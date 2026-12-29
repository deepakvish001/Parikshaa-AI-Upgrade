import java.io.*;
import java.util.*;

class User {
    private String role;

    User(String role) { this.role = role; }

    String role() { return role; }

    void setRole(String role) { this.role = role; }
}

interface Report {
    String title();
    String read(String section);
    String write(String section, String text);
    String clear(String section);
}

class AccessRules {
    private final Map<String, Set<String>> allowed = new HashMap<>();

    void allow(String role, String action) {
        allowed.computeIfAbsent(role, r -> new HashSet<>()).add(action);
    }

    void forbid(String role, String action) {
        if (allowed.containsKey(role)) allowed.get(role).remove(action);
    }

    boolean can(String role, String action) {
        return allowed.containsKey(role) && allowed.get(role).contains(action);
    }
}

class GuardedReport implements Report {
    private final Report real;
    private final User user;
    private final AccessRules rules;

    GuardedReport(Report real, User user, AccessRules rules) {
        this.real = real;
        this.user = user;
        this.rules = rules;
    }

    private boolean may(String action) { return rules.can(user.role(), action); }

    public String title() { return real.title(); }

    public String read(String section) { return may("read") ? real.read(section) : "denied"; }

    public String write(String section, String text) {
        return may("write") ? real.write(section, text) : "denied";
    }

    public String clear(String section) {
        return may("write") && may("clear") ? real.clear(section) : "denied";
    }
}

// ---- The program around your classes. ----
class FileReport implements Report {
    private final String name;
    private final Map<String, String> texts = new HashMap<>();
    final List<String> log = new ArrayList<>();

    FileReport(String name) { this.name = name; }

    public String title() { log.add("title"); return name + "-report"; }
    public String read(String section) { log.add("read:" + section); return texts.getOrDefault(section, "none"); }
    public String write(String section, String text) {
        log.add("write:" + section);
        texts.put(section, text);
        return "saved";
    }
    public String clear(String section) {
        log.add("clear:" + section);
        return texts.remove(section) != null ? "cleared" : "none";
    }
}

class SealedReport extends FileReport {
    SealedReport(String name) { super(name); }

    public String read(String section) { super.read(section); return "sealed"; }
    public String write(String section, String text) { super.write(section, text); return "sealed"; }
    public String clear(String section) { super.clear(section); return "sealed"; }
}

public class Main {
    static final AccessRules rules = new AccessRules();
    static final Map<String, FileReport> reports = new HashMap<>();
    static final Map<String, User> users = new HashMap<>();
    static final Map<String, Report> guards = new HashMap<>();

    static Report guard(String name, String report) {
        return guards.computeIfAbsent(name + " " + report,
            k -> new GuardedReport(reports.get(report), users.get(name), rules));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        reports.put("sales", new FileReport("sales"));
        reports.put("salary", new SealedReport("salary"));
        for (int q = in.nextInt(); q > 0; q--) {
            String cmd = in.next(), a = in.next();
            String line = null;
            switch (cmd) {
                case "allow" -> rules.allow(a, in.next());
                case "forbid" -> rules.forbid(a, in.next());
                case "can" -> line = rules.can(a, in.next()) ? "yes" : "no";
                case "user" -> {
                    String role = in.next();
                    if (users.containsKey(a)) users.get(a).setRole(role);
                    else users.put(a, new User(role));
                }
                case "title" -> line = guard(a, in.next()).title();
                case "read" -> line = guard(a, in.next()).read(in.next());
                case "write" -> line = guard(a, in.next()).write(in.next(), in.next());
                case "clear" -> line = guard(a, in.next()).clear(in.next());
                case "lend" -> {
                    User user = users.get(in.next());
                    line = new GuardedReport(guard(a, in.next()), user, rules).read(in.next());
                }
                default -> {
                    List<String> log = reports.get(a).log;
                    line = log.isEmpty() ? "-" : String.join(" ", log);
                    log.clear();
                }
            }
            if (line != null) out.append(line).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

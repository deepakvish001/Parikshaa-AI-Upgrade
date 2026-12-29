import java.io.*;
import java.util.*;

class Form {
    final String name, plan;
    final int age;

    Form(String name, int age, String plan) {
        this.name = name;
        this.age = age;
        this.plan = plan;
    }
}

interface Rule {
    String problem(Form form);
}

interface Step {
    String name();
    void run(int number, Form form);
}

interface Audit {
    void write(String line);
}

class NameRule implements Rule {
    NameRule(int least) {} // TODO

    public String problem(Form form) { return ""; }
}

class AgeRule implements Rule {
    AgeRule(int least, int most) {}

    public String problem(Form form) { return ""; }
}

class MemberBook {
    boolean has(String name) { return false; }

    int add(Form form) { return 0; }

    int count() { return 0; }
}

// The old sign-up: rules, members, steps and audit in one place.
class SignUp {
    private final Audit audit;
    private final List<Form> members = new ArrayList<>();
    private final List<Step> steps = new ArrayList<>();

    SignUp(MemberBook book, Audit audit) { this.audit = audit; }

    void addRule(Rule rule) {} // the rules are still written into join

    void addStep(Step step) { steps.add(step); }

    String join(Form form) {
        // rules
        if (form.name.length() < 3) {
            audit.write("refuse " + form.name + " short");
            return "refused short";
        }
        if (form.age < 12) {
            audit.write("refuse " + form.name + " young");
            return "refused young";
        }
        if (form.age > 80) {
            audit.write("refuse " + form.name + " old");
            return "refused old";
        }
        for (Form member : members) {
            if (member.name.equals(form.name)) {
                audit.write("refuse " + form.name + " taken");
                return "refused taken";
            }
        }
        // account
        members.add(form);
        int number = members.size();
        audit.write("join " + form.name + " " + number);
        // welcome
        for (Step step : steps) step.run(number, form);
        return "member " + number;
    }

    int retry() { return 0; }
}

// ---- The program around your classes. ----
class PlanRule implements Rule {
    private final String plan;

    PlanRule(String plan) { this.plan = plan; }

    public String problem(Form form) { return form.plan.equals(plan) ? "full" : ""; }
}

class LoudStep implements Step {
    private final String part;
    private final Set<String> broken;
    private final StringBuilder out;

    LoudStep(String part, Set<String> broken, StringBuilder out) {
        this.part = part;
        this.broken = broken;
        this.out = out;
    }

    public String name() { return part; }

    public void run(int number, Form form) {
        if (broken.contains(part)) throw new RuntimeException(part + " is down");
        out.append(part).append(' ').append(form.name).append(' ').append(number).append('\n');
    }
}

class LoudAudit implements Audit {
    private final Set<String> broken;
    private final StringBuilder out;

    LoudAudit(Set<String> broken, StringBuilder out) {
        this.broken = broken;
        this.out = out;
    }

    public void write(String line) {
        if (broken.contains("audit")) throw new RuntimeException("audit is down");
        out.append("audit: ").append(line).append('\n');
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Set<String> broken = new HashSet<>();
        MemberBook book = new MemberBook();
        Audit audit = new LoudAudit(broken, out);
        Map<String, SignUp> desks = Map.of("gate", new SignUp(book, audit), "web", new SignUp(book, audit));
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("members")) {
                out.append(book.count()).append('\n');
                continue;
            }
            String first = in.next();
            SignUp desk = desks.get(first);
            switch (name) {
                case "rule" -> {
                    String kind = in.next();
                    if (kind.equals("name")) desk.addRule(new NameRule(in.nextInt()));
                    else if (kind.equals("age")) desk.addRule(new AgeRule(in.nextInt(), in.nextInt()));
                    else desk.addRule(new PlanRule(in.next()));
                }
                case "step" -> desk.addStep(new LoudStep(in.next(), broken, out));
                case "break" -> broken.add(first);
                case "mend" -> broken.remove(first);
                case "join" -> {
                    String answer = desk.join(new Form(in.next(), in.nextInt(), in.next()));
                    out.append(answer).append('\n');
                }
                default -> {
                    int done = desk.retry();
                    out.append(done).append('\n');
                }
            }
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

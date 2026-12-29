import java.io.*;
import java.util.*;

interface MemberRepository {
    void save(String name, int balance);
    int find(String name);
    boolean remove(String name);
    List<String> names();
}

interface Log {
    void append(String line);
    List<String> lines();
}

class MapRepository implements MemberRepository {
    private final TreeMap<String, Integer> balances = new TreeMap<>();

    public void save(String name, int balance) { balances.put(name, balance); }
    public int find(String name) { return balances.getOrDefault(name, -1); }
    public boolean remove(String name) { return balances.remove(name) != null; }
    public List<String> names() { return new ArrayList<>(balances.keySet()); }
}

class LogRepository implements MemberRepository {
    private final Log log;
    private final MapRepository now = new MapRepository();

    LogRepository(Log log) {
        this.log = log;
        for (String line : log.lines()) {
            String[] part = line.split(" ");
            if (part[0].equals("+")) now.save(part[1], Integer.parseInt(part[2]));
            else now.remove(part[1]);
        }
    }

    public void save(String name, int balance) {
        now.save(name, balance);
        log.append("+ " + name + " " + balance);
    }

    public int find(String name) { return now.find(name); }

    public boolean remove(String name) {
        boolean there = now.remove(name);
        if (there) log.append("- " + name);
        return there;
    }

    public List<String> names() { return now.names(); }
}

class RepositoryContract {
    String firstBroken(MemberRepository r) {
        if (r.find("nobody") != -1 || r.remove("nobody")) return "unknown";
        r.save("ravi", 10);
        r.save("ravi", 25);
        if (r.find("ravi") != 25) return "replace";
        if (!r.remove("ravi") || r.find("ravi") != -1 || !r.names().isEmpty()) return "remove";
        for (String name : List.of("zoya", "asha", "meena", "asha")) r.save(name, 5);
        return r.names().equals(List.of("asha", "meena", "zoya")) ? "ok" : "order";
    }
}

// ---- The program around your classes. ----
class PaperLog implements Log {
    private final List<String> lines = new ArrayList<>();

    public void append(String line) { lines.add(line); }
    public List<String> lines() { return new ArrayList<>(lines); }
}

class Zero extends MapRepository {
    @Override public int find(String name) { return Math.max(0, super.find(name)); }
}

class Liar extends MapRepository {
    @Override public boolean remove(String name) {
        super.remove(name);
        return true;
    }
}

class Old extends MapRepository {
    @Override public void save(String name, int balance) {
        if (find(name) == -1) super.save(name, balance);
    }
}

class Keep extends MapRepository {
    @Override public boolean remove(String name) { return find(name) != -1; }
}

class Adding extends MapRepository {
    private final List<String> added = new ArrayList<>();

    @Override public void save(String name, int balance) {
        if (find(name) == -1) {
            added.remove(name);
            added.add(name);
        }
        super.save(name, balance);
    }

    @Override public List<String> names() {
        List<String> there = new ArrayList<>(added);
        there.removeIf(n -> find(n) == -1);
        return there;
    }
}

public class Main {
    static MemberRepository make(String kind) {
        return switch (kind) {
            case "map" -> new MapRepository();
            case "log" -> new LogRepository(new PaperLog());
            case "zero" -> new Zero();
            case "liar" -> new Liar();
            case "old" -> new Old();
            case "keep" -> new Keep();
            default -> new Adding();
        };
    }

    static String ask(MemberRepository r, String name, String who) {
        if (name.equals("find")) return "" + r.find(who);
        if (name.equals("remove")) return r.remove(who) ? "yes" : "no";
        List<String> names = r.names();
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        PaperLog paper = new PaperLog();
        MemberRepository map = new MapRepository(), log = new LogRepository(paper);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "new" -> {
                    paper = new PaperLog();
                    map = new MapRepository();
                    log = new LogRepository(paper);
                }
                case "reopen" -> log = new LogRepository(paper);
                case "save" -> {
                    String who = in.next();
                    int balance = in.nextInt();
                    map.save(who, balance);
                    log.save(who, balance);
                }
                case "lines" -> {
                    List<String> lines = paper.lines();
                    out.append(lines.size());
                    if (!lines.isEmpty()) out.append(' ').append(lines.get(lines.size() - 1));
                    out.append('\n');
                }
                case "check" -> out.append(new RepositoryContract().firstBroken(make(in.next()))).append('\n');
                default -> {
                    String who = name.equals("names") ? "" : in.next();
                    String x = ask(map, name, who), y = ask(log, name, who);
                    out.append(x.equals(y) ? x : "map " + x + " log " + y).append('\n');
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

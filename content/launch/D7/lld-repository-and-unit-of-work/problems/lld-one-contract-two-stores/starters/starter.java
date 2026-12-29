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
    public void save(String name, int balance) {} // TODO
    public int find(String name) { return 0; }
    public boolean remove(String name) { return false; }
    public List<String> names() { return new ArrayList<>(); }
}

class LogRepository implements MemberRepository {
    LogRepository(Log log) {}
    public void save(String name, int balance) {}
    public int find(String name) { return 0; }
    public boolean remove(String name) { return false; }
    public List<String> names() { return new ArrayList<>(); }
}

class RepositoryContract {
    String firstBroken(MemberRepository repository) { return ""; }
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

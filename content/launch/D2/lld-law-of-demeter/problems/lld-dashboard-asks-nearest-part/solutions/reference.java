import java.io.*;
import java.util.*;

interface Part {
    int openTasks();

    int hoursLeft();

    int lastDay();
}

class Task implements Part {
    private int hours;
    private final int day;

    Task(int hours, int day) {
        this.hours = hours;
        this.day = day;
    }

    void work(int hours) { this.hours = Math.max(0, this.hours - hours); }

    public int openTasks() { return hours > 0 ? 1 : 0; }

    public int hoursLeft() { return hours; }

    public int lastDay() { return hours > 0 ? day : 0; }
}

abstract class Group implements Part {
    private final List<Part> parts = new ArrayList<>();

    void add(Part part) { parts.add(part); }

    public int openTasks() { return parts.stream().mapToInt(Part::openTasks).sum(); }

    public int hoursLeft() { return parts.stream().mapToInt(Part::hoursLeft).sum(); }

    public int lastDay() { return parts.stream().mapToInt(Part::lastDay).max().orElse(0); }
}

class Member extends Group {}

class Team extends Group {}

class Project extends Group {
    private final int reserve;

    Project(int reserve) { this.reserve = reserve; }

    @Override
    public int hoursLeft() { return openTasks() > 0 ? super.hoursLeft() + reserve : 0; }
}

class Dashboard {
    private final Map<String, Part> watched = new LinkedHashMap<>();

    boolean watch(String name, Part part) { return watched.putIfAbsent(name, part) == null; }

    String line(String name) {
        Part part = watched.get(name);
        if (part == null) return "unknown";
        int count = part.openTasks();
        if (count == 0) return name + " done";
        return name + " " + count + " open " + part.hoursLeft() + " h day " + part.lastDay();
    }

    String busiest() {
        String best = "-";
        int most = 0;
        for (Map.Entry<String, Part> entry : watched.entrySet()) {
            int hours = entry.getValue().hoursLeft();
            if (hours > most) {
                best = entry.getKey();
                most = hours;
            }
        }
        return best;
    }
}

// ---- The program around your classes. ----
class Vendor implements Part {
    private int count, hours, day;

    Vendor(int count, int hours, int day) {
        this.count = count;
        this.hours = hours;
        this.day = day;
    }

    void deliver() { count = hours = day = 0; }

    public int openTasks() { return count; }

    public int hoursLeft() { return hours; }

    public int lastDay() { return day; }
}

public class Main {
    static void put(Part group, Part part) {
        if (group instanceof Team) ((Team) group).add(part);
        else if (group instanceof Project) ((Project) group).add(part);
        else ((Member) group).add(part);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Dashboard board = new Dashboard();
        Map<String, Part> parts = new HashMap<>();
        Map<String, Task> tasks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), id = name.equals("busiest") ? "" : in.next();
            switch (name) {
                case "member" -> parts.put(id, new Member());
                case "team" -> parts.put(id, new Team());
                case "project" -> parts.put(id, new Project(in.nextInt()));
                case "vendor" -> parts.put(id, new Vendor(in.nextInt(), in.nextInt(), in.nextInt()));
                case "deliver" -> ((Vendor) parts.get(id)).deliver();
                case "task" -> {
                    String member = in.next();
                    tasks.put(id, new Task(in.nextInt(), in.nextInt()));
                    put(parts.get(member), tasks.get(id));
                }
                case "work" -> tasks.get(id).work(in.nextInt());
                case "add" -> put(parts.get(id), parts.get(in.next()));
                case "watch" -> out.append(board.watch(id, parts.get(id)) ? "yes\n" : "no\n");
                case "line" -> out.append(board.line(id)).append('\n');
                default -> out.append(board.busiest()).append('\n');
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

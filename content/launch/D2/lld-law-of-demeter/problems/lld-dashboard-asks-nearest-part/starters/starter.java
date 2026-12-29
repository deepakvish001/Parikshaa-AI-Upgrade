import java.io.*;
import java.util.*;

interface Part {
    int openTasks();

    int hoursLeft();

    int lastDay();
}

class Task implements Part {
    int hours;
    final int day;

    Task(int hours, int day) {
        this.hours = hours;
        this.day = day;
    }

    void work(int hours) { this.hours = Math.max(0, this.hours - hours); }

    public int openTasks() { return 0; } // TODO

    public int hoursLeft() { return 0; }

    public int lastDay() { return 0; }
}

class Member implements Part {
    final List<Part> tasks = new ArrayList<>();

    void add(Part part) { tasks.add(part); }

    public int openTasks() { return 0; }

    public int hoursLeft() { return 0; }

    public int lastDay() { return 0; }
}

class Team implements Part {
    final List<Part> members = new ArrayList<>();

    void add(Part part) { members.add(part); }

    public int openTasks() { return 0; }

    public int hoursLeft() { return 0; }

    public int lastDay() { return 0; }
}

class Project implements Part {
    final int reserve;
    final List<Part> teams = new ArrayList<>();

    Project(int reserve) { this.reserve = reserve; }

    void add(Part part) { teams.add(part); }

    public int openTasks() { return 0; }

    public int hoursLeft() { return 0; }

    public int lastDay() { return 0; }
}

class Dashboard {
    private final Map<String, Part> projects = new LinkedHashMap<>();

    boolean watch(String name, Part part) { return projects.putIfAbsent(name, part) == null; }

    private int[] numbers(Part watched) {
        int count = 0, hours = 0, day = 0;
        if (!(watched instanceof Project)) return new int[] {0, 0, 0};
        Project project = (Project) watched;
        for (Part team : project.teams) {
            if (!(team instanceof Team)) continue;
            for (Part member : ((Team) team).members) {
                if (!(member instanceof Member)) continue;
                for (Part part : ((Member) member).tasks) {
                    Task task = (Task) part;
                    if (task.hours == 0) continue;
                    count++;
                    hours += task.hours;
                    day = Math.max(day, task.day);
                }
            }
        }
        return new int[] {count, count > 0 ? hours + project.reserve : 0, day};
    }

    String line(String name) {
        if (!projects.containsKey(name)) return "unknown";
        int[] n = numbers(projects.get(name));
        return n[0] == 0 ? name + " done" : name + " " + n[0] + " open " + n[1] + " h day " + n[2];
    }

    String busiest() {
        String best = "-";
        int most = 0;
        for (String name : projects.keySet()) {
            int hours = numbers(projects.get(name))[1];
            if (hours > most) {
                best = name;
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

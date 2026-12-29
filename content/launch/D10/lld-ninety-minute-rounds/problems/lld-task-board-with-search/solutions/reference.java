import java.io.*;
import java.util.*;

interface Filter {
    boolean matches(Task task);
}

class Task {
    private final String id, title;
    private final List<String> past = new ArrayList<>();

    Task(String id, String title) {
        this.id = id;
        this.title = title;
    }

    String id() { return id; }

    String title() { return title; }

    String column() { return past.get(past.size() - 1); }

    void enter(String column) { past.add(column); }

    List<String> history() { return new ArrayList<>(past); }
}

class HasWord implements Filter {
    private final String word;

    HasWord(String word) { this.word = word; }

    public boolean matches(Task task) { return Arrays.asList(task.title().split(" ")).contains(word); }
}

class InColumn implements Filter {
    private final String column;

    InColumn(String column) { this.column = column; }

    public boolean matches(Task task) { return task.column().equals(column); }
}

class Both implements Filter {
    private final Filter first, second;

    Both(Filter first, Filter second) {
        this.first = first;
        this.second = second;
    }

    public boolean matches(Task task) { return first.matches(task) && second.matches(task); }
}

class Column {
    final List<String> ids = new ArrayList<>();
    int limit;

    Column(int limit) { this.limit = limit; }

    boolean isFull() { return ids.size() >= limit; }
}

class TaskBoard {
    private final Map<String, Column> columns = new HashMap<>();
    private final Map<String, Task> tasks = new LinkedHashMap<>();

    boolean addColumn(String name, int limit) { return columns.putIfAbsent(name, new Column(limit)) == null; }

    boolean setLimit(String name, int limit) {
        if (!columns.containsKey(name)) return false;
        columns.get(name).limit = limit;
        return true;
    }

    private boolean hasRoom(String column) { return columns.containsKey(column) && !columns.get(column).isFull(); }

    private void put(Task task, String column) {
        columns.get(column).ids.add(task.id());
        task.enter(column);
    }

    boolean add(String id, String column, String title) {
        if (tasks.containsKey(id) || !hasRoom(column)) return false;
        Task task = new Task(id, title);
        tasks.put(id, task);
        put(task, column);
        return true;
    }

    boolean move(String id, String column) {
        Task task = tasks.get(id);
        if (task == null || task.column().equals(column) || !hasRoom(column)) return false;
        columns.get(task.column()).ids.remove(id);
        put(task, column);
        return true;
    }

    List<String> tasks(String column) {
        return columns.containsKey(column) ? new ArrayList<>(columns.get(column).ids) : new ArrayList<>();
    }

    List<String> history(String id) { return tasks.containsKey(id) ? tasks.get(id).history() : new ArrayList<>(); }

    List<String> search(Filter filter) {
        List<String> found = new ArrayList<>();
        for (Task task : tasks.values()) if (filter.matches(task)) found.add(task.id());
        return found;
    }
}

// ---- The program around your classes. ----
class Longer implements Filter {
    private final int words;

    Longer(int words) { this.words = words; }

    public boolean matches(Task task) { return task.title().split(" ").length > words; }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void say(boolean b) { out.append(b ? "yes\n" : "no\n"); }

    static void say(List<String> list) {
        out.append(list.isEmpty() ? "-" : String.join(" ", list)).append('\n');
        list.add("scribble");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        TaskBoard board = new TaskBoard();
        Map<String, Filter> kept = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            switch (name) {
                case "word" -> kept.put(a, new HasWord(in.next()));
                case "in" -> kept.put(a, new InColumn(in.next()));
                case "longer" -> kept.put(a, new Longer(in.nextInt()));
                case "both" -> kept.put(a, new Both(kept.get(in.next()), kept.get(in.next())));
                case "column" -> say(board.addColumn(a, in.nextInt()));
                case "limit" -> say(board.setLimit(a, in.nextInt()));
                case "add" -> {
                    String column = in.next();
                    StringJoiner title = new StringJoiner(" ");
                    for (int k = in.nextInt(); k > 0; k--) title.add(in.next());
                    say(board.add(a, column, title.toString()));
                }
                case "move" -> say(board.move(a, in.next()));
                case "tasks" -> say(board.tasks(a));
                case "history" -> say(board.history(a));
                default -> say(board.search(kept.get(a)));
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

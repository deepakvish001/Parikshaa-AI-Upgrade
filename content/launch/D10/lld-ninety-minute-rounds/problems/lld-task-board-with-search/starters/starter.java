import java.io.*;
import java.util.*;

interface Filter {
    boolean matches(Task task);
}

class Task {
    String id() { return ""; }

    String title() { return ""; }

    String column() { return ""; }
}

class HasWord implements Filter {
    HasWord(String word) {} // TODO

    public boolean matches(Task task) { return false; }
}

class InColumn implements Filter {
    InColumn(String column) {}

    public boolean matches(Task task) { return false; }
}

class Both implements Filter {
    Both(Filter first, Filter second) {}

    public boolean matches(Task task) { return false; }
}

class TaskBoard {
    boolean addColumn(String name, int limit) { return false; }

    boolean setLimit(String name, int limit) { return false; }

    boolean add(String id, String column, String title) { return false; }

    boolean move(String id, String column) { return false; }

    List<String> tasks(String column) { return new ArrayList<>(); }

    List<String> history(String id) { return new ArrayList<>(); }

    List<String> search(Filter filter) { return new ArrayList<>(); }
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

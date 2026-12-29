import java.io.*;
import java.util.*;

class Board {
    private final Map<String, Integer> levels = new HashMap<>();

    int get(String lamp) { return levels.getOrDefault(lamp, 0); }

    void set(String lamp, int level) { levels.put(lamp, level); }
}

interface Command {
    void run();
    void undo();
}

class SetLevel implements Command {
    SetLevel(Board board, String lamp, int level) {} // TODO

    public void run() {}

    public void undo() {}
}

class Macro implements Command {
    void add(Command command) {}

    public void run() {}

    public void undo() {}
}

// ---- The program around your classes. ----
class Say implements Command {
    private final String word;
    private final List<String> diary;

    Say(String word, List<String> diary) {
        this.word = word;
        this.diary = diary;
    }

    public void run() { diary.add(word); }

    public void undo() { diary.add("un-" + word); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Board board = new Board();
        List<String> diary = new ArrayList<>();
        Map<String, Macro> macros = new HashMap<>();
        for (int i = 1; i <= 5; i++) macros.put("m" + i, new Macro());
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "set" -> macros.get(in.next()).add(new SetLevel(board, in.next(), in.nextInt()));
                case "say" -> macros.get(in.next()).add(new Say(in.next(), diary));
                case "put" -> macros.get(in.next()).add(macros.get(in.next()));
                case "run" -> macros.get(in.next()).run();
                case "undo" -> macros.get(in.next()).undo();
                case "show" -> out.append(board.get("red")).append(' ').append(board.get("blue")).append(' ')
                        .append(board.get("gold")).append(' ').append(board.get("green")).append('\n');
                default -> {
                    out.append(diary.isEmpty() ? "-" : String.join(" ", diary)).append('\n');
                    diary.clear();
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

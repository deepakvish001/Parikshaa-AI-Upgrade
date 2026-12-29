import java.io.*;
import java.util.*;

interface Player {
    int choose(List<String> cells);
}

class Nearest implements Player {
    Nearest(int target) {} // TODO

    public int choose(List<String> cells) { return 0; }
}

class Game {
    Game(int size, int need, List<String> marks) {}

    void seat(String mark, Player player) {}

    String step() { return ""; }

    String turn() { return ""; }

    String winner() { return ""; }

    List<String> rows() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Script implements Player {
    private final Deque<Integer> wishes = new ArrayDeque<>();

    void add(int cell) { wishes.add(cell); }

    public int choose(List<String> cells) { return wishes.isEmpty() ? -1 : wishes.poll(); }
}

class Scribbler implements Player {
    private final String mark;

    Scribbler(String mark) { this.mark = mark; }

    public int choose(List<String> cells) {
        int last = cells.lastIndexOf(".");
        for (int i = 0; i < cells.size(); i++) cells.set(i, mark);
        return last;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Game> games = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), g = in.next();
            Game game = games.get(g);
            switch (name) {
                case "game" -> {
                    int size = in.nextInt(), need = in.nextInt();
                    List<String> marks = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) marks.add(in.next());
                    games.put(g, new Game(size, need, marks));
                }
                case "near" -> game.seat(in.next(), new Nearest(in.nextInt()));
                case "script" -> {
                    String mark = in.next();
                    Script script = new Script();
                    for (int k = in.nextInt(); k > 0; k--) script.add(in.nextInt());
                    game.seat(mark, script);
                }
                case "scribble" -> {
                    String mark = in.next();
                    game.seat(mark, new Scribbler(mark));
                }
                case "play" -> {
                    List<String> words = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) words.add(game.step());
                    out.append(String.join(" ", words)).append('\n');
                }
                case "turn" -> out.append(game.turn()).append('\n');
                case "winner" -> out.append(game.winner()).append('\n');
                default -> out.append(String.join(" ", game.rows())).append('\n');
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

import java.io.*;
import java.util.*;

interface Player {
    int choose(List<String> cells);
}

class Nearest implements Player {
    private final int target;

    Nearest(int target) { this.target = target; }

    public int choose(List<String> cells) {
        int best = -1;
        for (int i = 0; i < cells.size(); i++) {
            if (!cells.get(i).equals(".")) continue;
            if (best < 0 || Math.abs(i - target) < Math.abs(best - target)) best = i;
        }
        return best;
    }
}

class Game {
    private static final int[][] WAYS = {{0, 1}, {1, 0}, {1, 1}, {1, -1}};
    private final int size, need;
    private final List<String> marks;
    private final List<String> cells;
    private final Map<String, Player> players = new HashMap<>();
    private int moves = 0;
    private String winner = "-";
    private boolean over = false;

    Game(int size, int need, List<String> marks) {
        this.size = size;
        this.need = need;
        this.marks = new ArrayList<>(marks);
        this.cells = new ArrayList<>(Collections.nCopies(size * size, "."));
    }

    void seat(String mark, Player player) { players.put(mark, player); }

    String step() {
        if (over) return "over";
        String mark = turn();
        Player player = players.get(mark);
        if (player == null) return "nobody";
        int cell = player.choose(new ArrayList<>(cells));
        if (cell < 0 || cell >= cells.size() || !cells.get(cell).equals(".")) return "refused";
        cells.set(cell, mark);
        moves++;
        if (hasLine(cell, mark)) {
            winner = mark;
            over = true;
            return "win";
        }
        over = moves == cells.size();
        return over ? "draw" : "ok";
    }

    String turn() { return over ? "-" : marks.get(moves % marks.size()); }

    String winner() { return winner; }

    List<String> rows() {
        List<String> rows = new ArrayList<>();
        for (int r = 0; r < size; r++) rows.add(String.join("", cells.subList(r * size, r * size + size)));
        return rows;
    }

    private boolean hasLine(int cell, String mark) {
        for (int[] w : WAYS) {
            if (1 + run(cell, w[0], w[1], mark) + run(cell, -w[0], -w[1], mark) >= need) return true;
        }
        return false;
    }

    private int run(int cell, int dr, int dc, String mark) {
        int r = cell / size + dr, c = cell % size + dc, length = 0;
        while (r >= 0 && r < size && c >= 0 && c < size && cells.get(r * size + c).equals(mark)) {
            length++;
            r += dr;
            c += dc;
        }
        return length;
    }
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

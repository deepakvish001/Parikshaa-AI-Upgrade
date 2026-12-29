import java.io.*;
import java.util.*;

interface HouseRule {
    default int move(int at, int roll, int to) { return to; }

    default boolean again(int roll, int square) { return false; }
}

class StartWith implements HouseRule {
    StartWith(int number) {} // TODO
}

class Bounce implements HouseRule {
    Bounce(int last) {}
}

class RollAgain implements HouseRule {
    RollAgain(int number) {}
}

class Game {
    Game(int last, List<String> names) {}

    boolean addJump(int start, int end) { return false; }

    void addRule(HouseRule rule) {}

    int roll(int number) { return 0; }

    int where(String name) { return 0; }

    String turn() { return ""; }

    String winner() { return ""; }
}

// ---- The program around your classes. ----
class Slip implements HouseRule {
    private final int step;

    Slip(int step) { this.step = step; }

    public int move(int at, int roll, int to) { return to > 0 && to % step == 0 ? to - 1 : to; }
}

class Rest implements HouseRule {
    private final int square;

    Rest(int square) { this.square = square; }

    public boolean again(int roll, int square) { return square == this.square; }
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
                    int last = in.nextInt();
                    List<String> names = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) names.add(in.next());
                    games.put(g, new Game(last, names));
                }
                case "jump" -> out.append(game.addJump(in.nextInt(), in.nextInt()) ? "yes" : "no").append('\n');
                case "start" -> game.addRule(new StartWith(in.nextInt()));
                case "bounce" -> game.addRule(new Bounce(in.nextInt()));
                case "again" -> game.addRule(new RollAgain(in.nextInt()));
                case "slip" -> game.addRule(new Slip(in.nextInt()));
                case "rest" -> game.addRule(new Rest(in.nextInt()));
                case "roll" -> {
                    int k = in.nextInt();
                    for (int i = 0; i < k; i++) out.append(i > 0 ? " " : "").append(game.roll(in.nextInt()));
                    out.append('\n');
                }
                case "where" -> out.append(game.where(in.next())).append('\n');
                case "turn" -> out.append(game.turn()).append('\n');
                default -> out.append(game.winner()).append('\n');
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

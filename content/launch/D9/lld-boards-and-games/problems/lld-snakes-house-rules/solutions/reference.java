import java.io.*;
import java.util.*;

interface HouseRule {
    default int move(int at, int roll, int to) { return to; }

    default boolean again(int roll, int square) { return false; }
}

class StartWith implements HouseRule {
    private final int number;

    StartWith(int number) { this.number = number; }

    public int move(int at, int roll, int to) { return at == 0 && roll != number ? at : to; }
}

class Bounce implements HouseRule {
    private final int last;

    Bounce(int last) { this.last = last; }

    public int move(int at, int roll, int to) { return to > last ? 2 * last - to : to; }
}

class RollAgain implements HouseRule {
    private final int number;

    RollAgain(int number) { this.number = number; }

    public boolean again(int roll, int square) { return roll == number; }
}

class Game {
    private final int last;
    private final List<String> names;
    private final Map<String, Integer> squares = new HashMap<>();
    private final Map<Integer, Integer> jumps = new HashMap<>();
    private final List<HouseRule> rules = new ArrayList<>();
    private int next = 0;
    private String winner = "-";

    Game(int last, List<String> names) {
        this.last = last;
        this.names = new ArrayList<>(names);
        for (String name : names) squares.put(name, 0);
    }

    boolean addJump(int start, int end) {
        if (start < 1 || start >= last || end < 1 || end > last) return false;
        if (start == end || jumps.containsKey(start)) return false;
        jumps.put(start, end);
        return true;
    }

    void addRule(HouseRule rule) { rules.add(rule); }

    int roll(int number) {
        if (!winner.equals("-")) return -1;
        String name = turn();
        int square = target(squares.get(name), number);
        squares.put(name, square);
        if (square == last) winner = name;
        else if (!rollsAgain(number, square)) next = (next + 1) % names.size();
        return square;
    }

    int where(String name) { return squares.get(name); }

    String turn() { return winner.equals("-") ? names.get(next) : "-"; }

    String winner() { return winner; }

    private int target(int at, int number) {
        int to = at + number;
        for (HouseRule rule : rules) to = rule.move(at, number, to);
        if (to > last || to == at) return at;
        return jumps.getOrDefault(to, to);
    }

    private boolean rollsAgain(int number, int square) {
        for (HouseRule rule : rules) {
            if (rule.again(number, square)) return true;
        }
        return false;
    }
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

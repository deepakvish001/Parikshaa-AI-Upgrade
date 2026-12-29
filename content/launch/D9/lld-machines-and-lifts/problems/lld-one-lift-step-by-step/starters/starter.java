import java.io.*;
import java.util.*;

interface Panel {
    void opened(Lift lift, int floor);
}

class Lift {
    Lift(int top, int start) {} // TODO

    int floor() { return 0; }

    String direction() { return ""; }

    List<Integer> waiting() { return new ArrayList<>(); }

    void addPanel(Panel panel) {}

    boolean press(int floor) { return false; }

    boolean call(int floor, String direction) { return false; }

    String step() { return ""; }
}

// ---- The program around your classes. ----
class Board implements Panel {
    private final String name;

    Board(String name) { this.name = name; }

    public void opened(Lift lift, int floor) { Main.say(name + " " + floor); }
}

class Robot implements Panel {
    private final int from, to;

    Robot(int from, int to) {
        this.from = from;
        this.to = to;
    }

    public void opened(Lift lift, int floor) {
        if (floor == from) lift.press(to);
    }
}

public class Main {
    private static final StringBuilder out = new StringBuilder();

    static void say(String line) { out.append(line).append('\n'); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        List<Lift> lifts = new ArrayList<>();
        Lift lift = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "new" -> {
                    lift = new Lift(in.nextInt(), in.nextInt());
                    lifts.add(lift);
                }
                case "use" -> lift = lifts.get(in.nextInt() - 1);
                case "press" -> say(lift.press(in.nextInt()) ? "yes" : "no");
                case "call" -> say(lift.call(in.nextInt(), in.next()) ? "yes" : "no");
                case "board" -> lift.addPanel(new Board(in.next()));
                case "robot" -> lift.addPanel(new Robot(in.nextInt(), in.nextInt()));
                case "step" -> {
                    String word = lift.step();
                    say(word + " " + lift.floor());
                }
                case "waiting" -> {
                    List<Integer> floors = lift.waiting();
                    StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
                    for (int f : floors) line.add("" + f);
                    say(line.toString());
                    floors.clear();
                }
                default -> {
                    for (int k = name.equals("go") ? in.nextInt() : 0; k > 0; k--) lift.step();
                    say(lift.floor() + " " + lift.direction());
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

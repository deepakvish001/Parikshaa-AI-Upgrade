import java.io.*;
import java.util.*;

interface Line {
    void join(int token, String kind);
    int next();
}

interface Board {
    void show(int counter, int token);
    String text();
}

interface Tally {
    void add(int counter);
    int count(int counter);
}

class ArrivalLine implements Line {
    public void join(int token, String kind) {} // TODO

    public int next() { return 0; }
}

class LastCallsBoard implements Board {
    LastCallsBoard(int size) {}

    public void show(int counter, int token) {}

    public String text() { return "-"; }
}

class CounterTally implements Tally {
    public void add(int counter) {}

    public int count(int counter) { return 0; }
}

// The old panel: it does the three jobs itself and does not use the parts yet.
class CounterPanel {
    private int last = 0;
    private final Deque<Integer> waiting = new ArrayDeque<>();
    private final List<int[]> calls = new ArrayList<>();
    private final Map<Integer, Integer> served = new HashMap<>();

    CounterPanel(Line line, Board board, Tally tally) {}

    int take(String kind) {
        last++;
        waiting.add(last);
        return last;
    }

    int call(int counter) {
        if (waiting.isEmpty()) return 0;
        int token = waiting.poll();
        calls.removeIf(c -> c[0] == counter);
        calls.add(0, new int[] {counter, token});
        if (calls.size() > 3) calls.remove(3);
        served.merge(counter, 1, Integer::sum);
        return token;
    }

    String board() {
        List<String> parts = new ArrayList<>();
        for (int[] c : calls) parts.add(c[0] + ":" + c[1]);
        return parts.isEmpty() ? "-" : String.join(" ", parts);
    }

    int served(int counter) { return served.getOrDefault(counter, 0); }
}

// ---- The program around your classes. ----
class SeniorLine implements Line {
    private final Deque<Integer> seniors = new ArrayDeque<>(), others = new ArrayDeque<>();

    public void join(int token, String kind) { (kind.equals("senior") ? seniors : others).add(token); }

    public int next() {
        Deque<Integer> line = seniors.isEmpty() ? others : seniors;
        return line.isEmpty() ? 0 : line.poll();
    }
}

class LoudBoard implements Board {
    private final StringBuilder out;
    private int shown = 0;

    LoudBoard(StringBuilder out) { this.out = out; }

    public void show(int counter, int token) {
        shown++;
        out.append("loud ").append(counter).append(' ').append(token).append('\n');
    }

    public String text() { return "shown " + shown; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, CounterPanel> panels = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next(), answer;
            CounterPanel panel = panels.get(who);
            switch (name) {
                case "panel" -> {
                    Line line = in.next().equals("senior") ? new SeniorLine() : new ArrivalLine();
                    int size = in.nextInt();
                    Board board = size > 0 ? new LastCallsBoard(size) : new LoudBoard(out);
                    panels.put(who, new CounterPanel(line, board, new CounterTally()));
                    continue;
                }
                case "take" -> answer = "" + panel.take(in.next());
                case "call" -> answer = "" + panel.call(in.nextInt());
                case "board" -> answer = panel.board();
                default -> answer = "" + panel.served(in.nextInt());
            }
            out.append(answer).append('\n');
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

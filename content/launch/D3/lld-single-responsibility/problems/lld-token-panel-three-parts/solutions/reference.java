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
    private final Deque<Integer> waiting = new ArrayDeque<>();

    public void join(int token, String kind) { waiting.add(token); }

    public int next() { return waiting.isEmpty() ? 0 : waiting.poll(); }
}

class LastCallsBoard implements Board {
    private final int size;
    private final List<int[]> calls = new ArrayList<>();

    LastCallsBoard(int size) { this.size = size; }

    public void show(int counter, int token) {
        calls.removeIf(c -> c[0] == counter);
        calls.add(0, new int[] {counter, token});
        if (calls.size() > size) calls.remove(size);
    }

    public String text() {
        List<String> parts = new ArrayList<>();
        for (int[] c : calls) parts.add(c[0] + ":" + c[1]);
        return parts.isEmpty() ? "-" : String.join(" ", parts);
    }
}

class CounterTally implements Tally {
    private final Map<Integer, Integer> counts = new HashMap<>();

    public void add(int counter) { counts.merge(counter, 1, Integer::sum); }

    public int count(int counter) { return counts.getOrDefault(counter, 0); }
}

class CounterPanel {
    private final Line line;
    private final Board board;
    private final Tally tally;
    private int last = 0;

    CounterPanel(Line line, Board board, Tally tally) {
        this.line = line;
        this.board = board;
        this.tally = tally;
    }

    int take(String kind) {
        last++;
        line.join(last, kind);
        return last;
    }

    int call(int counter) {
        int token = line.next();
        if (token != 0) {
            board.show(counter, token);
            tally.add(counter);
        }
        return token;
    }

    String board() { return board.text(); }

    int served(int counter) { return tally.count(counter); }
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

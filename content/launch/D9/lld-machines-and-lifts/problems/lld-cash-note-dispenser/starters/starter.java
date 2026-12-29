import java.io.*;
import java.util.*;

interface Feeder {
    boolean push(int value, int count);

    void present();

    void pullBack();
}

class CashMachine {
    CashMachine(Feeder feeder, int room, int perSlip, int perDay) {} // TODO

    int load(int value, int count) { return 0; }

    String withdraw(String card, int amount) { return ""; }

    int notesLeft(int value) { return 0; }

    int total() { return 0; }

    int leftToday(String card) { return 0; }

    void newDay() {}
}

// ---- The program around your classes. ----
class NotingFeeder implements Feeder {
    final Set<Integer> jams = new HashSet<>();
    final StringBuilder calls = new StringBuilder();

    public boolean push(int value, int count) {
        boolean good = !jams.contains(value);
        calls.append(" ").append(value).append("x").append(count).append(good ? "" : "!");
        return good;
    }

    public void present() { calls.append(" open"); }

    public void pullBack() { calls.append(" back"); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NotingFeeder feeder = null;
        CashMachine machine = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> {
                    feeder = new NotingFeeder();
                    machine = new CashMachine(feeder, in.nextInt(), in.nextInt(), in.nextInt());
                }
                case "load" -> out.append(machine.load(in.nextInt(), in.nextInt())).append('\n');
                case "take" -> {
                    feeder.calls.setLength(0);
                    String word = machine.withdraw(in.next(), in.nextInt());
                    out.append(word).append(feeder.calls).append('\n');
                }
                case "jam" -> feeder.jams.add(in.nextInt());
                case "fix" -> feeder.jams.remove(in.nextInt());
                case "notes" -> out.append(machine.notesLeft(in.nextInt())).append('\n');
                case "total" -> out.append(machine.total()).append('\n');
                case "left" -> out.append(machine.leftToday(in.next())).append('\n');
                default -> machine.newDay();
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

import java.io.*;
import java.util.*;

interface Feeder {
    boolean push(int value, int count);

    void present();

    void pullBack();
}

class Cassette {
    private final int room;
    int notes = 0;
    boolean blocked = false;

    Cassette(int room) { this.room = room; }

    int load(int count) {
        int taken = Math.min(count, room - notes);
        notes += taken;
        blocked = false;
        return taken;
    }
}

class CashMachine {
    private final Feeder feeder;
    private final int room, perSlip, perDay;
    private final TreeMap<Integer, Cassette> cassettes = new TreeMap<>(Comparator.reverseOrder());
    private final Map<String, Integer> today = new HashMap<>();

    CashMachine(Feeder feeder, int room, int perSlip, int perDay) {
        this.feeder = feeder;
        this.room = room;
        this.perSlip = perSlip;
        this.perDay = perDay;
    }

    int load(int value, int count) {
        return cassettes.computeIfAbsent(value, v -> new Cassette(room)).load(count);
    }

    String withdraw(String card, int amount) {
        if (amount > perSlip) return "over-slip";
        if (amount > leftToday(card)) return "over-day";
        Map<Integer, Integer> plan = new TreeMap<>(Comparator.reverseOrder());
        if (!plan(usableValues(), 0, amount, plan, new HashSet<>())) return "no-notes";
        if (!handOut(plan)) return "jam";
        plan.forEach((value, count) -> cassettes.get(value).notes -= count);
        today.merge(card, amount, Integer::sum);
        return "paid";
    }

    int notesLeft(int value) { return cassettes.containsKey(value) ? cassettes.get(value).notes : 0; }

    int total() {
        int sum = 0;
        for (var e : cassettes.entrySet()) sum += e.getKey() * e.getValue().notes;
        return sum;
    }

    int leftToday(String card) { return perDay - today.getOrDefault(card, 0); }

    void newDay() { today.clear(); }

    private List<Integer> usableValues() {
        List<Integer> values = new ArrayList<>();
        for (var e : cassettes.entrySet()) if (!e.getValue().blocked) values.add(e.getKey());
        return values;
    }

    /** Fills the plan and returns true if the rest can be paid with the values from i on. */
    private boolean plan(List<Integer> values, int i, int rest, Map<Integer, Integer> plan, Set<Integer> hopeless) {
        if (rest == 0) return true;
        if (i == values.size() || hopeless.contains(rest * 8 + i)) return false;
        int value = values.get(i);
        for (int count = Math.min(cassettes.get(value).notes, rest / value); count >= 0; count--) {
            if (plan(values, i + 1, rest - count * value, plan, hopeless)) {
                if (count > 0) plan.put(value, count);
                return true;
            }
        }
        hopeless.add(rest * 8 + i);
        return false;
    }

    private boolean handOut(Map<Integer, Integer> plan) {
        for (var e : plan.entrySet()) {
            if (!feeder.push(e.getKey(), e.getValue())) {
                cassettes.get(e.getKey()).blocked = true;
                feeder.pullBack();
                return false;
            }
        }
        feeder.present();
        return true;
    }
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

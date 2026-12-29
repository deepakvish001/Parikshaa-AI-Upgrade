import java.io.*;
import java.util.*;

interface Unit {
    long cost();

    long raiseCost(int percent);

    boolean canRaise(int percent);

    boolean giveRaise(int percent);
}

class Person implements Unit {
    private long pay;
    private final long most;

    Person(long pay, long most) {
        this.pay = pay;
        this.most = most;
    }

    public long cost() { return pay; }

    public long raiseCost(int percent) { return pay * percent / 100; }

    public boolean canRaise(int percent) { return pay + raiseCost(percent) <= most; }

    public boolean giveRaise(int percent) {
        if (!canRaise(percent)) return false;
        pay += raiseCost(percent);
        return true;
    }
}

class Team implements Unit {
    private final long budget;
    private final List<Unit> units = new ArrayList<>();

    Team(long budget) { this.budget = budget; }

    boolean add(Unit unit) { return cost() + unit.cost() <= budget && units.add(unit); }

    public long cost() {
        long sum = 0;
        for (Unit u : units) sum += u.cost();
        return sum;
    }

    public long raiseCost(int percent) {
        long sum = 0;
        for (Unit u : units) sum += u.raiseCost(percent);
        return sum;
    }

    public boolean canRaise(int percent) {
        if (units.isEmpty()) return true;
        if (cost() + raiseCost(percent) > budget) return false;
        for (Unit u : units) if (!u.canRaise(percent)) return false;
        return true;
    }

    public boolean giveRaise(int percent) {
        if (!canRaise(percent)) return false;
        for (Unit u : units) u.giveRaise(percent);
        return true;
    }
}

// ---- The program around your classes. ----
class Agency implements Unit {
    private final long hands;
    private long rate;

    Agency(long hands, long rate) {
        this.hands = hands;
        this.rate = rate;
    }

    public long cost() { return hands * rate; }

    public long raiseCost(int percent) { return hands * (rate * percent / 100); }

    public boolean canRaise(int percent) { return percent <= 10 && rate + rate * percent / 100 <= 5000; }

    public boolean giveRaise(int percent) {
        if (!canRaise(percent)) return false;
        rate += rate * percent / 100;
        return true;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Unit> units = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            Unit unit = units.get(key);
            switch (name) {
                case "person" -> units.put(key, new Person(in.nextLong(), in.nextLong()));
                case "team" -> units.put(key, new Team(in.nextLong()));
                case "agency" -> units.put(key, new Agency(in.nextLong(), in.nextLong()));
                case "cost" -> out.append(unit.cost()).append('\n');
                case "more" -> out.append(unit.raiseCost(in.nextInt())).append('\n');
                case "add" -> out.append(((Team) units.get(in.next())).add(unit) ? "yes\n" : "no\n");
                case "can" -> out.append(unit.canRaise(in.nextInt()) ? "yes\n" : "no\n");
                default -> out.append(unit.giveRaise(in.nextInt()) ? "yes\n" : "no\n");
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

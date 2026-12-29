import java.io.*;
import java.util.*;

interface Bank {
    boolean accepts(String card);

    boolean check(String card, int pin);

    void block(String card);

    boolean take(String card, int amount);
}

abstract class Step {
    protected final CashMachine machine;

    Step(CashMachine machine) { this.machine = machine; }

    abstract String name();

    String fill(int amount) { return "refused"; }

    String insert(String card) { return "refused"; }

    String pin(int code) { return "refused"; }

    String amount(int rupees) { return "refused"; }

    String cancel() { return "refused"; }
}

class Empty extends Step {
    Empty(CashMachine machine) { super(machine); }

    String name() { return "empty"; }

    String fill(int amount) {
        machine.cash += amount;
        machine.endVisit();
        return "ok";
    }
}

class Ready extends Empty {
    Ready(CashMachine machine) { super(machine); }

    String name() { return "ready"; }

    String insert(String card) {
        if (!machine.bank.accepts(card)) return "returned";
        machine.step = new NeedPin(machine, card);
        return "ok";
    }
}

abstract class Visit extends Step {
    protected final String card;

    Visit(CashMachine machine, String card) {
        super(machine);
        this.card = card;
    }

    String cancel() {
        machine.endVisit();
        return "card";
    }
}

class NeedPin extends Visit {
    private int wrong = 0;

    NeedPin(CashMachine machine, String card) { super(machine, card); }

    String name() { return "pin"; }

    String pin(int code) {
        if (machine.bank.check(card, code)) {
            machine.step = new NeedAmount(machine, card);
            return "ok";
        }
        if (++wrong < 3) return "wrong";
        machine.bank.block(card);
        machine.endVisit();
        return "kept";
    }
}

class NeedAmount extends Visit {
    NeedAmount(CashMachine machine, String card) { super(machine, card); }

    String name() { return "amount"; }

    String amount(int rupees) {
        if (rupees % 100 != 0) return "notes";
        if (rupees > machine.cash) return "short";
        if (!machine.bank.take(card, rupees)) return "balance";
        machine.cash -= rupees;
        machine.endVisit();
        return "paid";
    }
}

class CashMachine {
    // Open to the states of this machine, which are in the same package.
    final Bank bank;
    int cash;
    Step step;

    CashMachine(Bank bank, int cash) {
        this.bank = bank;
        this.cash = cash;
        endVisit();
    }

    void endVisit() { step = cash > 0 ? new Ready(this) : new Empty(this); }

    String fill(int amount) { return step.fill(amount); }

    String insert(String card) { return step.insert(card); }

    String pin(int code) { return step.pin(code); }

    String amount(int rupees) { return step.amount(rupees); }

    String cancel() { return step.cancel(); }

    String state() { return step.name(); }
}

// ---- The program around your classes. ----
class CityBank implements Bank {
    private final Map<String, Integer> pins = new HashMap<>(), balance = new HashMap<>();
    private final Set<String> blocked = new HashSet<>();
    private final List<String> calls = new ArrayList<>();

    void openCard(String card, int pin, int money) {
        pins.put(card, pin);
        balance.put(card, money);
        blocked.remove(card);
    }

    String takeCalls() {
        String all = calls.isEmpty() ? "-" : String.join(" ", calls);
        calls.clear();
        return all;
    }

    public boolean accepts(String card) {
        calls.add("accepts:" + card);
        return pins.containsKey(card) && !blocked.contains(card);
    }

    public boolean check(String card, int pin) {
        calls.add("check:" + card);
        return pins.get(card) == pin;
    }

    public void block(String card) {
        calls.add("block:" + card);
        blocked.add(card);
    }

    public boolean take(String card, int amount) {
        calls.add("take:" + card + ":" + amount);
        if (balance.get(card) < amount) return false;
        balance.merge(card, -amount, Integer::sum);
        return true;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        CityBank bank = new CityBank();
        Map<String, CashMachine> machines = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("calls")) {
                out.append(bank.takeCalls()).append('\n');
                continue;
            }
            String who = in.next();
            CashMachine m = machines.get(who);
            switch (name) {
                case "card" -> bank.openCard(who, in.nextInt(), in.nextInt());
                case "machine" -> machines.put(who, new CashMachine(bank, in.nextInt()));
                case "fill" -> out.append(m.fill(in.nextInt())).append('\n');
                case "insert" -> out.append(m.insert(in.next())).append('\n');
                case "pin" -> out.append(m.pin(in.nextInt())).append('\n');
                case "amount" -> out.append(m.amount(in.nextInt())).append('\n');
                case "cancel" -> out.append(m.cancel()).append('\n');
                default -> out.append(m.state()).append('\n');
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

import java.io.*;
import java.util.*;

interface OrderState {
    String name();

    List<String> actions();

    String perform(String action, Order order);
}

class FinalState implements OrderState {
    private final String name;

    FinalState(String name) { this.name = name; }

    public String name() { return name; }

    public List<String> actions() { return List.of(); }

    public String perform(String action, Order order) { return ""; }
}

class PlacedState implements OrderState {
    public String name() { return "placed"; }

    public List<String> actions() { return List.of("cancel", "pay"); }

    public String perform(String action, Order order) {
        if (action.equals("pay")) {
            order.moveTo(new PaidState());
            return "paid " + order.amount();
        }
        order.moveTo(new FinalState("cancelled"));
        return "cancelled, nothing to pay back";
    }
}

class PaidState implements OrderState {
    public String name() { return "paid"; }

    public List<String> actions() { return List.of("cancel", "ship"); }

    public String perform(String action, Order order) {
        if (action.equals("ship")) {
            order.moveTo(new ShippedState());
            return "on the way";
        }
        order.moveTo(new FinalState("cancelled"));
        return "cancelled, " + order.amount() + " paid back";
    }
}

class ShippedState implements OrderState {
    private int missed = 0;

    public String name() { return "shipped"; }

    public List<String> actions() { return List.of("deliver", "miss"); }

    public String perform(String action, Order order) {
        if (action.equals("deliver")) {
            order.moveTo(new DeliveredState());
            return "delivered";
        }
        if (++missed < 3) return "nobody home, try " + missed;
        order.moveTo(new FinalState("cancelled"));
        return "sent back, " + order.amount() + " paid back";
    }
}

class DeliveredState implements OrderState {
    public String name() { return "delivered"; }

    public List<String> actions() { return List.of("return"); }

    public String perform(String action, Order order) {
        order.moveTo(new FinalState("returned"));
        return "returned, " + order.amount() + " paid back";
    }
}

class Order {
    private final int amount;
    private OrderState state;
    private final List<String> history = new ArrayList<>();

    Order(int amount, OrderState start) {
        this.amount = amount;
        moveTo(start);
    }

    int amount() { return amount; }

    OrderState state() { return state; }

    void moveTo(OrderState state) {
        this.state = state;
        history.add(state.name());
    }

    List<String> actions() { return new ArrayList<>(state.actions()); }

    String act(String action) {
        if (!state.actions().contains(action)) return "cannot " + action + " while " + state.name();
        return state.perform(action, this);
    }

    List<String> history() { return new ArrayList<>(history); }
}

// ---- The program around your classes. ----
class DraftState implements OrderState {
    private final List<String> allowed = new ArrayList<>(List.of("submit"));

    public String name() { return "draft"; }

    public List<String> actions() { return allowed; }

    public String perform(String action, Order order) {
        order.moveTo(new PlacedState());
        return "sent in";
    }
}

class CheckState implements OrderState {
    private final OrderState before;
    private final List<String> allowed = new ArrayList<>(List.of("approve", "note"));
    private int notes = 0;

    CheckState(OrderState before) { this.before = before; }

    public String name() { return "check"; }

    public List<String> actions() { return allowed; }

    public String perform(String action, Order order) {
        if (action.equals("note")) return "note " + ++notes;
        order.moveTo(before);
        return "approved";
    }
}

public class Main {
    static String show(List<String> words) {
        String line = words.isEmpty() ? "-" : String.join(" ", words);
        try {
            words.clear();
        } catch (UnsupportedOperationException e) {
            // a list that nobody can change is fine too
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Order> orders = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            Order order = orders.get(who);
            switch (name) {
                case "order" -> orders.put(who, new Order(in.nextInt(), new PlacedState()));
                case "draft" -> orders.put(who, new Order(in.nextInt(), new DraftState()));
                case "check" -> order.moveTo(new CheckState(order.state()));
                case "act" -> out.append(order.act(in.next())).append('\n');
                case "actions" -> out.append(show(order.actions())).append('\n');
                default -> out.append(show(order.history())).append('\n');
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

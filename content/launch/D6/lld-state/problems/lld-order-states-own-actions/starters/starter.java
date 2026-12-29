import java.io.*;
import java.util.*;

interface OrderState {
    String name();

    List<String> actions();

    String perform(String action, Order order);
}

class PlacedState implements OrderState {
    public String name() { return "placed"; }

    public List<String> actions() { return new ArrayList<>(); } // TODO: this state, the states after it, and the order

    public String perform(String action, Order order) { return ""; }
}

class Order {
    Order(int amount, OrderState start) {}

    int amount() { return 0; }

    OrderState state() { return null; }

    void moveTo(OrderState state) {}

    List<String> actions() { return new ArrayList<>(); }

    String act(String action) { return ""; }

    List<String> history() { return new ArrayList<>(); }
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

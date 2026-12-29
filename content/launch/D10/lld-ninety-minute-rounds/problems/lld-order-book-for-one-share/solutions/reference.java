import java.io.*;
import java.util.*;

interface Terms {
    boolean mayStart(int wanted, int available);

    boolean restWaits();
}

interface Tape {
    void trade(String buyId, String sellId, int price, int quantity);
}

class Stay implements Terms {
    public boolean mayStart(int wanted, int available) { return true; }

    public boolean restWaits() { return true; }
}

class NowOnly implements Terms {
    public boolean mayStart(int wanted, int available) { return true; }

    public boolean restWaits() { return false; }
}

class AllNow implements Terms {
    public boolean mayStart(int wanted, int available) { return available >= wanted; }

    public boolean restWaits() { return false; }
}

class Order {
    final String id;
    final Side side;
    final int price;
    int left; // 0 as soon as it does not wait any more

    Order(String id, Side side, int price, int quantity) {
        this.id = id;
        this.side = side;
        this.price = price;
        this.left = quantity;
    }
}

/** The waiting orders of one side, in the order in which they trade. */
class Side {
    private final int direction; // 1: a low price is good, -1: a high one
    private final List<Order> orders = new ArrayList<>();

    Side(int direction) { this.direction = direction; }

    private boolean goodEnough(int price, int limit) { return direction * price <= direction * limit; }

    void add(Order order) {
        int i = 0;
        while (i < orders.size() && goodEnough(orders.get(i).price, order.price)) i++;
        orders.add(i, order);
    }

    void remove(Order order) { orders.remove(order); }

    List<Order> accepted(int limit) {
        List<Order> list = new ArrayList<>();
        for (Order o : orders) if (goodEnough(o.price, limit)) list.add(o);
        return list;
    }

    List<String> levels() {
        Map<Integer, Integer> sums = new LinkedHashMap<>();
        for (Order o : orders) sums.merge(o.price, o.left, Integer::sum);
        List<String> texts = new ArrayList<>();
        sums.forEach((price, quantity) -> texts.add(price + ":" + quantity));
        return texts;
    }
}

class OrderBook {
    private final Tape tape;
    private final Side buyers = new Side(-1), sellers = new Side(1);
    private final Map<String, Order> orders = new HashMap<>();

    OrderBook(Tape tape) { this.tape = tape; }

    int buy(String id, int price, int quantity, Terms terms) {
        return place(new Order(id, buyers, price, quantity), sellers, terms);
    }

    int sell(String id, int price, int quantity, Terms terms) {
        return place(new Order(id, sellers, price, quantity), buyers, terms);
    }

    private int place(Order order, Side other, Terms terms) {
        if (orders.putIfAbsent(order.id, order) != null) return -1;
        int wanted = order.left, available = 0;
        List<Order> accepted = other.accepted(order.price);
        for (Order old : accepted) available += old.left;
        if (!terms.mayStart(wanted, available)) {
            order.left = 0;
            return 0;
        }
        for (Order old : accepted) {
            if (order.left == 0) break;
            trade(order, old);
        }
        int traded = wanted - order.left;
        if (order.left > 0 && terms.restWaits()) order.side.add(order);
        else order.left = 0;
        return traded;
    }

    private void trade(Order order, Order old) {
        int quantity = Math.min(order.left, old.left);
        order.left -= quantity;
        old.left -= quantity;
        if (old.left == 0) old.side.remove(old);
        boolean buying = order.side == buyers;
        tape.trade(buying ? order.id : old.id, buying ? old.id : order.id, old.price, quantity);
    }

    int left(String id) { return orders.containsKey(id) ? orders.get(id).left : 0; }

    int cancel(String id) {
        int left = left(id);
        if (left > 0) {
            Order order = orders.get(id);
            order.side.remove(order);
            order.left = 0;
        }
        return left;
    }

    boolean change(String id, int quantity) {
        int left = left(id);
        if (left == 0) return false;
        Order order = orders.get(id);
        order.left = quantity;
        if (quantity > left) {
            order.side.remove(order);
            order.side.add(order);
        }
        return true;
    }

    List<String> bids() { return buyers.levels(); }

    List<String> asks() { return sellers.levels(); }
}

// ---- The program around your classes. ----
class AtLeast implements Terms {
    private final int least;

    AtLeast(int least) { this.least = least; }

    public boolean mayStart(int wanted, int available) { return available >= Math.min(least, wanted); }

    public boolean restWaits() { return true; }
}

class Paper implements Tape {
    final List<String> lines = new ArrayList<>();

    public void trade(String buyId, String sellId, int price, int quantity) {
        lines.add(buyId + ":" + sellId + ":" + price + ":" + quantity);
    }
}

public class Main {
    static String text(List<String> list) { return list.isEmpty() ? "-" : String.join(" ", list); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Paper[] papers = {new Paper(), new Paper()};
        OrderBook[] books = {new OrderBook(papers[0]), new OrderBook(papers[1])};
        int k = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            OrderBook book = books[k];
            switch (name) {
                case "share" -> {
                    k = in.nextInt() - 1;
                    continue;
                }
                case "buy", "sell" -> {
                    String id = in.next();
                    int price = in.nextInt(), quantity = in.nextInt();
                    Terms terms = switch (in.next()) {
                        case "stay" -> new Stay();
                        case "now" -> new NowOnly();
                        case "all" -> new AllNow();
                        default -> new AtLeast(in.nextInt());
                    };
                    out.append(name.equals("buy") ? book.buy(id, price, quantity, terms) : book.sell(id, price, quantity, terms));
                }
                case "left" -> out.append(book.left(in.next()));
                case "cancel" -> out.append(book.cancel(in.next()));
                case "change" -> out.append(book.change(in.next(), in.nextInt()) ? "yes" : "no");
                case "bids" -> out.append(text(book.bids()));
                case "asks" -> out.append(text(book.asks()));
                default -> {
                    out.append(text(papers[k].lines));
                    papers[k].lines.clear();
                }
            }
            out.append('\n');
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

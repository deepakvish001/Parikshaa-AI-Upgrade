import java.io.*;
import java.util.*;

interface Catalog {
    int priceOf(String item);
}

interface Messenger {
    void send(String customer, String text);
}

class Ledger {
    private int total = 0;

    void add(int amount) { total += amount; }

    int total() { return total; }
}

class Shop {
    final OrderDesk orders;
    final RefundDesk refunds;
    final Ledger ledger;

    Shop(OrderDesk orders, RefundDesk refunds, Ledger ledger) {
        this.orders = orders;
        this.refunds = refunds;
        this.ledger = ledger;
    }
}

class OrderDesk {
    private final Catalog catalog;
    private final Ledger ledger;
    private final Messenger messenger;

    OrderDesk(Catalog catalog, Ledger ledger, Messenger messenger) {
        this.catalog = catalog;
        this.ledger = ledger;
        this.messenger = messenger;
    }

    int order(String customer, String item, int count) {
        int price = catalog.priceOf(item);
        if (price == 0) return -1;
        int cost = price * count;
        ledger.add(cost);
        messenger.send(customer, "paid " + cost);
        return cost;
    }
}

class RefundDesk {
    private final Ledger ledger;
    private final Messenger messenger;

    RefundDesk(Ledger ledger, Messenger messenger) {
        this.ledger = ledger;
        this.messenger = messenger;
    }

    boolean refund(String customer, int amount) {
        if (amount > ledger.total()) return false;
        ledger.add(-amount);
        messenger.send(customer, "back " + amount);
        return true;
    }
}

class Wiring {
    static Shop wireShop(Catalog catalog, Messenger messenger) {
        Ledger ledger = new Ledger();
        return new Shop(new OrderDesk(catalog, ledger, messenger), new RefundDesk(ledger, messenger), ledger);
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Map<String, Integer>> prices = new HashMap<>();
        Map<String, Shop> shops = new HashMap<>();
        for (String name : List.of("north", "south")) {
            Map<String, Integer> table = new HashMap<>();
            prices.put(name, table);
            shops.put(name, Wiring.wireShop(item -> table.getOrDefault(item, 0),
                (customer, text) -> out.append(name + " " + customer + " " + text + "\n")));
        }
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "price" -> prices.get(in.next()).put(in.next(), in.nextInt());
                case "order" -> {
                    int cost = shops.get(in.next()).orders.order(in.next(), in.next(), in.nextInt());
                    out.append(cost).append('\n');
                }
                case "refund" -> {
                    boolean done = shops.get(in.next()).refunds.refund(in.next(), in.nextInt());
                    out.append(done ? "yes\n" : "no\n");
                }
                case "total" -> out.append(shops.get(in.next()).ledger.total()).append('\n');
                default -> {
                    int price = in.nextInt();
                    int[] sent = {0};
                    Ledger ledger = new Ledger();
                    OrderDesk desk = new OrderDesk(item -> price, ledger, (customer, text) -> sent[0]++);
                    int cost = desk.order("test", "thing", in.nextInt());
                    out.append(cost + " " + ledger.total() + " " + sent[0] + "\n");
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

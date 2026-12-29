import java.io.*;
import java.util.*;

interface Stock {
    int count(String item);

    void change(String item, int by);
}

class StockGateway {
    private final Stock stock;

    StockGateway(Stock stock) { this.stock = stock; }

    int count(String item) { return stock.count(item); }

    void change(String item, int by) { stock.change(item, by); }
}

class StockService {
    private static final int MOST_IN_ONE_SALE = 10;
    private final StockGateway gateway;

    StockService(Stock stock) { gateway = new StockGateway(stock); }

    boolean allows(int n) { return n <= MOST_IN_ONE_SALE; }

    boolean knows(String item) { return gateway.count(item) >= 0; }

    int left(String item) { return knows(item) ? gateway.count(item) : 0; }

    void change(String item, int by) { gateway.change(item, by); }
}

class Counter {
    // TODO: talk to the stock directly, and make useStock work
    private Stock stock;
    private final StockService service;

    Counter(Stock stock) {
        this.stock = stock;
        service = new StockService(stock);
    }

    int left(String item) { return service.left(item); }

    String sell(String item, int n) {
        if (!service.allows(n)) return "limit";
        if (!service.knows(item)) return "unknown";
        if (service.left(item) < n) return "short";
        service.change(item, -n);
        return "sold";
    }

    String restock(String item, int n) {
        if (!service.knows(item)) return "unknown";
        service.change(item, n);
        return "ok";
    }

    void useStock(Stock stock) { this.stock = stock; }
}

// ---- The program around your classes. ----
class Shelf implements Stock {
    final Map<String, Integer> items = new HashMap<>();
    int counts = 0, changes = 0;

    public int count(String item) {
        counts++;
        return items.getOrDefault(item, -1);
    }

    public void change(String item, int by) {
        changes++;
        items.put(item, items.get(item) + by);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Shelf> shelves = Map.of("a", new Shelf(), "b", new Shelf());
        Map<String, Counter> counters = Map.of(
                "1", new Counter(shelves.get("a")), "2", new Counter(shelves.get("a")));
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), who = in.next();
            switch (command) {
                case "put" -> shelves.get(who).items.put(in.next(), in.nextInt());
                case "left" -> out.append(counters.get(who).left(in.next())).append('\n');
                case "sell" -> out.append(counters.get(who).sell(in.next(), in.nextInt())).append('\n');
                case "restock" -> out.append(counters.get(who).restock(in.next(), in.nextInt())).append('\n');
                case "use" -> counters.get(who).useStock(shelves.get(in.next()));
                default -> {
                    Shelf shelf = shelves.get(who);
                    out.append(shelf.counts).append(' ').append(shelf.changes).append('\n');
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

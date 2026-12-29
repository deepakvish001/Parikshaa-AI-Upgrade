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
    public boolean mayStart(int wanted, int available) { return false; } // TODO

    public boolean restWaits() { return false; }
}

class NowOnly implements Terms {
    public boolean mayStart(int wanted, int available) { return false; }

    public boolean restWaits() { return false; }
}

class AllNow implements Terms {
    public boolean mayStart(int wanted, int available) { return false; }

    public boolean restWaits() { return false; }
}

class OrderBook {
    OrderBook(Tape tape) {}

    int buy(String id, int price, int quantity, Terms terms) { return 0; }

    int sell(String id, int price, int quantity, Terms terms) { return 0; }

    int left(String id) { return 0; }

    int cancel(String id) { return 0; }

    boolean change(String id, int quantity) { return false; }

    List<String> bids() { return new ArrayList<>(); }

    List<String> asks() { return new ArrayList<>(); }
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

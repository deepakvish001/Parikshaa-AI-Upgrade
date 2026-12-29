import java.io.*;
import java.util.*;

interface BasketView {
    long count(String item);

    long price(String item);

    long total();
}

interface Offer {
    String name();

    long saving(BasketView basket);
}

class Basket implements BasketView {
    void put(String item, long price, long count) {} // TODO

    boolean take(String item, long count) { return false; }

    public long count(String item) { return 0; }

    public long price(String item) { return 0; }

    public long total() { return 0; }
}

class FreeUnits implements Offer {
    FreeUnits(String name, String item, long buy, long free) {}

    public String name() { return ""; }

    public long saving(BasketView basket) { return 0; }
}

class ItemPercent implements Offer {
    ItemPercent(String name, String item, long percent) {}

    public String name() { return ""; }

    public long saving(BasketView basket) { return 0; }
}

class PairPrice implements Offer {
    PairPrice(String name, String first, String second, long price) {}

    public String name() { return ""; }

    public long saving(BasketView basket) { return 0; }
}

class OfferDesk {
    void addOffer(String group, Offer offer) {}

    boolean endOffer(String name) { return false; }

    List<String> bill(BasketView basket) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class BigBasket implements Offer {
    private final String name;
    private final long least, amount;

    BigBasket(String name, long least, long amount) {
        this.name = name;
        this.least = least;
        this.amount = amount;
    }

    public String name() { return name; }

    public long saving(BasketView basket) { return basket.total() >= least ? amount : 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        OfferDesk desk = new OfferDesk();
        Map<String, Basket> baskets = new HashMap<>();
        Basket basket = new Basket();
        baskets.put("main", basket);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("bill")) {
                out.append(String.join(" ", desk.bill(basket))).append('\n');
                continue;
            }
            String a = in.next();
            switch (name) {
                case "basket" -> basket = baskets.computeIfAbsent(a, n -> new Basket());
                case "put" -> basket.put(a, in.nextLong(), in.nextLong());
                case "take" -> out.append(basket.take(a, in.nextLong()) ? "yes" : "no").append('\n');
                case "free" -> desk.addOffer(a, new FreeUnits(in.next(), in.next(), in.nextLong(), in.nextLong()));
                case "percent" -> desk.addOffer(a, new ItemPercent(in.next(), in.next(), in.nextLong()));
                case "pair" -> desk.addOffer(a, new PairPrice(in.next(), in.next(), in.next(), in.nextLong()));
                case "big" -> desk.addOffer(a, new BigBasket(in.next(), in.nextLong(), in.nextLong()));
                default -> out.append(desk.endOffer(a) ? "yes" : "no").append('\n');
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

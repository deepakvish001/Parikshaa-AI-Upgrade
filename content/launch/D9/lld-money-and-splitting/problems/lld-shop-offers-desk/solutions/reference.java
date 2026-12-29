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
    private final Map<String, Long> units = new HashMap<>();
    private final Map<String, Long> prices = new HashMap<>();

    void put(String item, long price, long count) {
        units.merge(item, count, Long::sum);
        prices.put(item, price);
    }

    boolean take(String item, long count) {
        if (count(item) < count) return false;
        units.merge(item, -count, Long::sum);
        return true;
    }

    public long count(String item) { return units.getOrDefault(item, 0L); }

    public long price(String item) { return count(item) > 0 ? prices.get(item) : 0; }

    public long total() {
        long sum = 0;
        for (String item : units.keySet()) sum += count(item) * price(item);
        return sum;
    }
}

abstract class NamedOffer implements Offer {
    private final String name;

    NamedOffer(String name) { this.name = name; }

    public String name() { return name; }
}

class FreeUnits extends NamedOffer {
    private final String item;
    private final long buy, free;

    FreeUnits(String name, String item, long buy, long free) {
        super(name);
        this.item = item;
        this.buy = buy;
        this.free = free;
    }

    public long saving(BasketView basket) { return basket.count(item) / (buy + free) * free * basket.price(item); }
}

class ItemPercent extends NamedOffer {
    private final String item;
    private final long percent;

    ItemPercent(String name, String item, long percent) {
        super(name);
        this.item = item;
        this.percent = percent;
    }

    public long saving(BasketView basket) { return basket.count(item) * basket.price(item) * percent / 100; }
}

class PairPrice extends NamedOffer {
    private final String first, second;
    private final long price;

    PairPrice(String name, String first, String second, long price) {
        super(name);
        this.first = first;
        this.second = second;
        this.price = price;
    }

    public long saving(BasketView basket) {
        long pairs = Math.min(basket.count(first), basket.count(second));
        return pairs * Math.max(0, basket.price(first) + basket.price(second) - price);
    }
}

class OfferDesk {
    private final Map<String, List<Offer>> groups = new TreeMap<>();

    void addOffer(String group, Offer offer) { groups.computeIfAbsent(group, g -> new ArrayList<>()).add(offer); }

    boolean endOffer(String name) {
        for (List<Offer> offers : groups.values())
            if (offers.removeIf(offer -> offer.name().equals(name))) return true;
        return false;
    }

    List<String> bill(BasketView basket) {
        long left = basket.total();
        List<String> words = new ArrayList<>();
        words.add("total:" + left);
        for (List<Offer> offers : groups.values()) {
            String name = "";
            long best = 0;
            for (Offer offer : offers) {
                long saving = offer.saving(basket);
                if (saving > best) {
                    best = saving;
                    name = offer.name();
                }
            }
            best = Math.min(best, left);
            if (best > 0) words.add(name + ":" + best);
            left -= best;
        }
        words.add("pay:" + left);
        return words;
    }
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

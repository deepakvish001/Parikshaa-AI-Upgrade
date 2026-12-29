import java.io.*;
import java.util.*;

interface Lamp {
    String name();
    int price();
}

interface Sweet {
    void add(int pieces);
    String box();
    int price();
}

interface Card {
    String text();
}

interface KitFactory {
    Lamp makeLamp();
    Sweet makeSweet(int pieces);
    Card makeCard(String name);
}

class SimpleLamp implements Lamp {
    private final String name;
    private final int price;

    SimpleLamp(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public String name() { return name; }

    public int price() { return price; }
}

class Greeting implements Card {
    private final String text;

    Greeting(String words, String name) { text = words + "-" + name; }

    public String text() { return text; }
}

class Laddu implements Sweet {
    private int pieces;

    Laddu(int pieces) { this.pieces = pieces; }

    public void add(int more) { pieces += more; }

    public String box() { return "laddu-" + pieces; }

    public int price() { return 12 * (pieces - pieces / 10); }
}

class MysorePak implements Sweet {
    private int pieces;

    MysorePak(int pieces) { this.pieces = pieces; }

    public void add(int more) { pieces += more; }

    public String box() { return "mysore-pak-" + pieces; }

    public int price() { return 50 * ((pieces + 3) / 4); }
}

class NorthKits implements KitFactory {
    public Lamp makeLamp() { return new SimpleLamp("diya", 30); }

    public Sweet makeSweet(int pieces) { return new Laddu(pieces); }

    public Card makeCard(String name) { return new Greeting("shubh-diwali", name); }
}

class SouthKits implements KitFactory {
    public Lamp makeLamp() { return new SimpleLamp("vilakku", 80); }

    public Sweet makeSweet(int pieces) { return new MysorePak(pieces); }

    public Card makeCard(String name) { return new Greeting("iniya-deepavali", name); }
}

class Kit {
    final Lamp lamp;
    final Sweet sweet;
    final Card card;

    Kit(KitFactory factory, String name, int pieces) {
        lamp = factory.makeLamp();
        sweet = factory.makeSweet(pieces);
        card = factory.makeCard(name);
    }
}

class KitShop {
    private final Map<String, KitFactory> factories = new HashMap<>();
    private final Map<Integer, Kit> kits = new HashMap<>();

    void addRegion(String region, KitFactory factory) { factories.put(region, factory); }

    int pack(String region, String name, int pieces) {
        KitFactory factory = factories.get(region);
        if (factory == null) return 0;
        int number = kits.size() + 1;
        kits.put(number, new Kit(factory, name, pieces));
        return number;
    }

    boolean addSweets(int number, int pieces) {
        Kit kit = kits.get(number);
        if (kit == null) return false;
        kit.sweet.add(pieces);
        return true;
    }

    int price(int number) {
        Kit kit = kits.get(number);
        return kit == null ? -1 : kit.lamp.price() + kit.sweet.price();
    }

    List<String> open(int number) {
        Kit kit = kits.get(number);
        return kit == null ? List.of() : List.of(kit.lamp.name(), kit.sweet.box(), kit.card.text());
    }
}

// ---- The program around your classes. ----
class OwnPart implements Lamp, Sweet, Card {
    private final String words;
    private final int rate;
    private int pieces;

    OwnPart(String words, int rate, int pieces) {
        this.words = words;
        this.rate = rate;
        this.pieces = pieces;
    }

    public void add(int more) { pieces += more; }
    public int price() { return rate * pieces; }
    public String box() { return words + "-" + pieces; }
    public String name() { return words; }
    public String text() { return words; }
}

class OwnKits implements KitFactory {
    private final String region;
    private final int rate;

    OwnKits(String region, int rate) {
        this.region = region;
        this.rate = rate;
    }

    public Lamp makeLamp() { return new OwnPart(region + "-lamp", 25, 1); }
    public Sweet makeSweet(int pieces) { return new OwnPart(region + "-sweet", rate, pieces); }
    public Card makeCard(String name) { return new OwnPart(region + "-" + name, 0, 0); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        KitShop shop = new KitShop();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "north" -> shop.addRegion(in.next(), new NorthKits());
                case "south" -> shop.addRegion(in.next(), new SouthKits());
                case "own" -> {
                    String region = in.next();
                    shop.addRegion(region, new OwnKits(region, in.nextInt()));
                }
                case "pack" -> out.append(shop.pack(in.next(), in.next(), in.nextInt())).append('\n');
                case "more" -> out.append(shop.addSweets(in.nextInt(), in.nextInt()) ? "yes\n" : "no\n");
                case "price" -> out.append(shop.price(in.nextInt())).append('\n');
                default -> {
                    List<String> texts = shop.open(in.nextInt());
                    out.append(texts.isEmpty() ? "-" : String.join(" ", texts)).append('\n');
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

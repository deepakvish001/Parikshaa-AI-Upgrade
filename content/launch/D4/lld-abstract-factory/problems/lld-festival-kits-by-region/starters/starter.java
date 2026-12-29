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

class NorthKits implements KitFactory {
    // TODO: also write the lamps, sweets and cards
    public Lamp makeLamp() { return null; }

    public Sweet makeSweet(int pieces) { return null; }

    public Card makeCard(String name) { return null; }
}

class SouthKits implements KitFactory {
    public Lamp makeLamp() { return null; }

    public Sweet makeSweet(int pieces) { return null; }

    public Card makeCard(String name) { return null; }
}

class KitShop {
    void addRegion(String region, KitFactory factory) {}

    int pack(String region, String name, int pieces) { return 0; }

    boolean addSweets(int number, int pieces) { return false; }

    int price(int number) { return 0; }

    List<String> open(int number) { return new ArrayList<>(); }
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

import java.io.*;
import java.util.*;

interface Piece {
    String label();
    int price();
}

interface Collection {
    Piece makeChair();
    Piece makeTable();
    Piece makeSofa();
}

class PricedPiece implements Piece {
    private final String label;
    private final int price;

    PricedPiece(String label, int price) {
        this.label = label;
        this.price = price;
    }

    public String label() { return label; }

    public int price() { return price; }
}

class WoodCollection implements Collection {
    private final int polish;

    WoodCollection(int polish) { this.polish = polish; }

    public Piece makeChair() { return new PricedPiece("wood-chair", 900 + polish); }

    public Piece makeTable() { return new PricedPiece("wood-table", 2500 + polish); }

    public Piece makeSofa() { return new PricedPiece("wood-sofa", 7000 + polish); }
}

class SteelCollection implements Collection {
    private final int percent;

    SteelCollection(int percent) { this.percent = percent; }

    private Piece piece(String label, int price) { return new PricedPiece(label, price * (100 - percent) / 100); }

    public Piece makeChair() { return piece("steel-chair", 700); }

    public Piece makeTable() { return piece("steel-table", 1800); }

    public Piece makeSofa() { return piece("steel-sofa", 5200); }
}

class Seller {
    private Collection collection;
    private List<String> kinds = new ArrayList<>();
    private List<Piece> pieces = new ArrayList<>();
    private final List<List<String>> closed = new ArrayList<>();

    Seller(Collection collection) { this.collection = collection; }

    private static Piece make(Collection from, String kind) {
        return switch (kind) {
            case "chair" -> from.makeChair();
            case "table" -> from.makeTable();
            case "sofa" -> from.makeSofa();
            default -> null;
        };
    }

    boolean want(String kind) {
        Piece piece = make(collection, kind);
        if (piece == null) return false;
        kinds.add(kind);
        pieces.add(piece);
        return true;
    }

    boolean changeTo(Collection next) {
        List<Piece> fresh = new ArrayList<>();
        for (String kind : kinds) {
            Piece piece = make(next, kind);
            if (piece == null) return false;
            fresh.add(piece);
        }
        collection = next;
        pieces = fresh;
        return true;
    }

    List<String> order() {
        List<String> labels = new ArrayList<>();
        for (Piece piece : pieces) labels.add(piece.label());
        return labels;
    }

    int total() {
        int sum = 0;
        for (Piece piece : pieces) sum += piece.price();
        return sum;
    }

    int close() {
        int total = total();
        if (!pieces.isEmpty()) closed.add(order());
        kinds = new ArrayList<>();
        pieces = new ArrayList<>();
        return total;
    }

    List<String> closed(int k) { return k <= closed.size() ? new ArrayList<>(closed.get(k - 1)) : new ArrayList<>(); }
}

// ---- The program around your classes. ----
class OwnCollection implements Collection {
    private final String word, missing;
    private final int price;
    private int made = 0;

    OwnCollection(String word, int price, String missing) {
        this.word = word;
        this.price = price;
        this.missing = missing;
    }

    private Piece make(String kind) {
        if (kind.equals(missing)) return null;
        String label = word + "-" + kind + "-" + ++made;
        return new Piece() {
            public String label() { return label; }
            public int price() { return price; }
        };
    }

    public Piece makeChair() { return make("chair"); }
    public Piece makeTable() { return make("table"); }
    public Piece makeSofa() { return make("sofa"); }
}

public class Main {
    static String show(List<String> labels) {
        String text = labels.isEmpty() ? "-" : String.join(" ", labels);
        labels.add("mine");
        return text;
    }

    static String word(boolean yes) { return yes ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Seller seller = new Seller(new WoodCollection(0));
        for (int q = in.nextInt(); q > 0; q--) {
            out.append(switch (in.next()) {
                case "wood" -> word(seller.changeTo(new WoodCollection(in.nextInt())));
                case "steel" -> word(seller.changeTo(new SteelCollection(in.nextInt())));
                case "own" -> word(seller.changeTo(new OwnCollection(in.next(), in.nextInt(), in.next())));
                case "want" -> word(seller.want(in.next()));
                case "order" -> show(seller.order());
                case "closed" -> show(seller.closed(in.nextInt()));
                case "total" -> "" + seller.total();
                default -> "" + seller.close();
            }).append('\n');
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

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

class WoodCollection implements Collection {
    // TODO: also write the class of the pieces
    WoodCollection(int polish) {}

    public Piece makeChair() { return null; }

    public Piece makeTable() { return null; }

    public Piece makeSofa() { return null; }
}

class SteelCollection implements Collection {
    SteelCollection(int percent) {}

    public Piece makeChair() { return null; }

    public Piece makeTable() { return null; }

    public Piece makeSofa() { return null; }
}

class Seller {
    Seller(Collection collection) {}

    boolean want(String kind) { return false; }

    boolean changeTo(Collection collection) { return false; }

    List<String> order() { return new ArrayList<>(); }

    int total() { return 0; }

    int close() { return 0; }

    List<String> closed(int k) { return new ArrayList<>(); }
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

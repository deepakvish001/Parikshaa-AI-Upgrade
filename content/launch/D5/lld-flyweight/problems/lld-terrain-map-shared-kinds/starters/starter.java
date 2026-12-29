import java.io.*;
import java.util.*;

class TileKind {
    final String name;
    private String symbol;
    private int cost;

    TileKind(String name, String symbol, int cost) {
        this.name = name;
        change(symbol, cost);
    }

    String symbol() { return symbol; }

    int cost() { return cost; }

    final void change(String symbol, int cost) {
        this.symbol = symbol;
        this.cost = cost;
    }
}

class Kinds {
    boolean define(String name, String symbol, int cost) { return false; } // TODO

    boolean derive(String name, String from) { return false; }

    TileKind get(String name) { return null; }
}

class TerrainMap {
    TerrainMap(Kinds kinds, int rows, int cols, String name) {}

    boolean set(int row, int col, String name) { return false; }

    String row(int number) { return ""; }

    int cost(int row, int col) { return 0; }

    int total() { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    static String tax(TileKind kind, int extra) {
        if (kind == null) return "unknown";
        kind.change(kind.symbol(), kind.cost() + extra);
        return String.valueOf(kind.cost());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Kinds kinds = new Kinds();
        Map<String, TerrainMap> maps = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            switch (name) {
                case "define" -> out.append(kinds.define(a, in.next(), in.nextInt()) ? "new\n" : "changed\n");
                case "derive" -> out.append(kinds.derive(a, in.next()) ? "yes\n" : "no\n");
                case "tax" -> out.append(tax(kinds.get(a), in.nextInt())).append('\n');
                case "map" -> maps.put(a, new TerrainMap(kinds, in.nextInt(), in.nextInt(), in.next()));
                case "set" -> out.append(maps.get(a).set(in.nextInt(), in.nextInt(), in.next()) ? "yes\n" : "no\n");
                case "row" -> out.append(maps.get(a).row(in.nextInt())).append('\n');
                case "cost" -> out.append(maps.get(a).cost(in.nextInt(), in.nextInt())).append('\n');
                default -> out.append(maps.get(a).total()).append('\n');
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

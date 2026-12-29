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
    private final Map<String, TileKind> kinds = new HashMap<>();

    boolean define(String name, String symbol, int cost) {
        TileKind known = kinds.get(name);
        if (known != null) {
            known.change(symbol, cost);
            return false;
        }
        kinds.put(name, new TileKind(name, symbol, cost));
        return true;
    }

    boolean derive(String name, String from) {
        TileKind source = kinds.get(from);
        if (source == null || kinds.containsKey(name)) return false;
        kinds.put(name, new TileKind(name, source.symbol(), source.cost()));
        return true;
    }

    TileKind get(String name) { return kinds.get(name); }
}

class TerrainMap {
    private final Kinds kinds;
    private final TileKind[][] tiles;

    TerrainMap(Kinds kinds, int rows, int cols, String name) {
        this.kinds = kinds;
        this.tiles = new TileKind[rows][cols];
        for (TileKind[] line : tiles) Arrays.fill(line, kinds.get(name));
    }

    boolean set(int row, int col, String name) {
        TileKind kind = kinds.get(name);
        boolean inside = 1 <= row && row <= tiles.length && 1 <= col && col <= tiles[0].length;
        if (kind == null || !inside) return false;
        tiles[row - 1][col - 1] = kind;
        return true;
    }

    String row(int number) {
        StringBuilder text = new StringBuilder();
        for (TileKind kind : tiles[number - 1]) text.append(kind.symbol());
        return text.toString();
    }

    int cost(int row, int col) { return tiles[row - 1][col - 1].cost(); }

    int total() {
        int sum = 0;
        for (TileKind[] line : tiles) for (TileKind kind : line) sum += kind.cost();
        return sum;
    }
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

import java.io.*;
import java.util.*;

abstract class Tile {
    /** The area of one tile in square centimetres. */
    abstract long area();
}

class SquareTile extends Tile {
    SquareTile(long side) {} // TODO

    long area() { return 0; }
}

class RectTile extends Tile {
    RectTile(long length, long width) {}

    long area() { return 0; }
}

class Estimate {
    void add(Tile tile, long count) {}

    long totalArea() { return 0; }

    long cost(long price) { return 0; }
}

// ---- The program around your classes. ----
class CornerTile extends Tile {
    private final long side, cut;

    CornerTile(long side, long cut) {
        this.side = side;
        this.cut = cut;
    }

    long area() { return side * side - cut * cut; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Estimate estimate = new Estimate();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> estimate = new Estimate();
                case "square" -> estimate.add(new SquareTile(in.nextLong()), in.nextLong());
                case "rect" -> estimate.add(new RectTile(in.nextLong(), in.nextLong()), in.nextLong());
                case "corner" -> estimate.add(new CornerTile(in.nextLong(), in.nextLong()), in.nextLong());
                case "area" -> out.append(estimate.totalArea()).append('\n');
                default -> out.append(estimate.cost(in.nextLong())).append('\n');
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

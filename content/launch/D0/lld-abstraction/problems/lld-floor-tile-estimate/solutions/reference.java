import java.io.*;
import java.util.*;

abstract class Tile {
    /** The area of one tile in square centimetres. */
    abstract long area();
}

class SquareTile extends Tile {
    private final long side;

    SquareTile(long side) { this.side = side; }

    long area() { return side * side; }
}

class RectTile extends Tile {
    private final long length, width;

    RectTile(long length, long width) {
        this.length = length;
        this.width = width;
    }

    long area() { return length * width; }
}

class Estimate {
    private long area = 0;

    void add(Tile tile, long count) { area += tile.area() * count; }

    long totalArea() { return area; }

    long cost(long price) { return (area * price + 9999) / 10000; }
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

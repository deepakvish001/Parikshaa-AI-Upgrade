import java.io.*;
import java.util.*;

public class Main {
    // One delivery point. d is the Manhattan distance to the hub, worked out once when the point is made.
    // compareTo says how two points are ordered: smaller d, then smaller x, then smaller y.
    // Long.compare never overflows, unlike returning a - b.
    record Point(long x, long y, long d) implements Comparable<Point> {
        static Point of(long x, long y, long hx, long hy) {
            return new Point(x, y, Math.abs(x - hx) + Math.abs(y - hy));
        }

        public int compareTo(Point o) {
            if (d != o.d) return Long.compare(d, o.d);
            if (x != o.x) return Long.compare(x, o.x);
            return Long.compare(y, o.y);
        }
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        long hx = readLong(in), hy = readLong(in);
        int n = (int) readLong(in);
        Point[] pts = new Point[n];
        for (int i = 0; i < n; i++) {
            long x = readLong(in), y = readLong(in);
            pts[i] = Point.of(x, y, hx, hy);   // viz: make
        }
        Arrays.sort(pts);                      // uses compareTo; moves only references, not the objects
        int count = pts.length;                // viz: sorted
        StringBuilder out = new StringBuilder();
        for (Point p : pts) {
            out.append(p.x()).append(' ').append(p.y()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }

    // Reads one integer (it may be negative) byte by byte: fast, and exact for every long.
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -v : v;
    }
}

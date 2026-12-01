import java.io.*;
import java.util.*;

public class Main {
    // Bug: compareTo looks only at the distance. Arrays.sort on objects is stable, so points with the same
    // distance stay in INPUT order instead of smaller x first, then smaller y.
    record Point(long x, long y, long d) implements Comparable<Point> {
        public int compareTo(Point o) { return Long.compare(d, o.d); }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        long hx = (long) in.nval;
        in.nextToken();
        long hy = (long) in.nval;
        in.nextToken();
        int n = (int) in.nval;
        Point[] pts = new Point[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            long x = (long) in.nval;
            in.nextToken();
            long y = (long) in.nval;
            pts[i] = new Point(x, y, Math.abs(x - hx) + Math.abs(y - hy));
        }
        Arrays.sort(pts);
        StringBuilder out = new StringBuilder();
        for (Point p : pts) out.append(p.x()).append(' ').append(p.y()).append('\n');
        System.out.print(out);
    }
}

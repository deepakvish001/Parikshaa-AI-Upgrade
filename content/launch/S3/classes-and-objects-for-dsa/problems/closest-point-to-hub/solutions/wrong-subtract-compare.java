import java.io.*;
import java.util.*;

public class Main {
    // Bug: the comparator returns (int) (a.d - b.d). The difference of two distances can be up to 4 * 10^9;
    // the cast to int cuts off the high bits, so the sign can flip and far points sort before near ones.
    record Point(long x, long y, long d) {}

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
        Comparator<Point> byRule = (a, b) -> {
            if (a.d() != b.d()) return (int) (a.d() - b.d());
            if (a.x() != b.x()) return (int) (a.x() - b.x());
            return (int) (a.y() - b.y());
        };
        Arrays.sort(pts, byRule);
        StringBuilder out = new StringBuilder();
        for (Point p : pts) out.append(p.x()).append(' ').append(p.y()).append('\n');
        System.out.print(out);
    }
}

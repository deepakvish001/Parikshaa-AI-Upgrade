import java.io.*;
import java.util.*;

public class Main {
    // One report: a spot on the city grid. A record writes equals and hashCode from both fields,
    // so p.equals(q) is true exactly when x and y are equal. p == q would ask "same object?".
    record Point(int x, int y) implements Comparable<Point> {
        public int compareTo(Point o) {
            if (x != o.x) return Integer.compare(x, o.x);
            return Integer.compare(y, o.y);
        }
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        Point[] pts = new Point[n];
        for (int i = 0; i < n; i++) {
            int x = readInt(in);
            int y = readInt(in);
            pts[i] = new Point(x, y);
        }
        Arrays.sort(pts);   // viz: sort
        long pairs = 0;   // up to about 2 * 10^10: past int
        int start = 0;
        for (int i = 1; i <= n; i++) {
            if (i == n || !pts[i].equals(pts[start])) {
                long f = i - start;
                pairs += f * (f - 1) / 2;   // viz: run
                start = i;
            }
        }
        System.out.println(pairs);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean negative = false;
        if (c == '-') {
            negative = true;
            c = in.read();
        }
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return negative ? -value : value;
    }
}

import java.io.*;
import java.util.*;

public class Main {
    // Corner i is at (x[i], y[i]). Return the number of pieces.
    static int countPieces(long[] x, long[] y) {
        int n = x.length, first = 0;
        while (y[first] == 0) first++;
        List<long[]> found = new ArrayList<>();  // {top, bottom, swaps}, the place is top / bottom
        int last = first;
        boolean onLine = false;
        long run = 0;
        for (int step = 1; step <= n; step++) {
            int i = (first + step) % n;
            if (y[i] == 0) {
                run = onLine ? Math.min(run, x[i]) : x[i];
                onLine = true;
                continue;
            }
            boolean swaps = (y[i] > 0) != (y[last] > 0);
            if (onLine) {
                found.add(new long[] {run, 1, swaps ? 1 : 0});
                onLine = false;
            } else if (swaps) {
                long top = x[last] * y[i] - y[last] * x[i], bottom = y[i] - y[last];
                if (bottom < 0) {
                    top = -top;
                    bottom = -bottom;
                }
                found.add(new long[] {top, bottom, 1});
            }
            last = i;
        }
        found.sort((a, b) -> Long.compare(a[0] * b[1], b[0] * a[1]));
        int pieces = 1;
        boolean inside = false;
        for (long[] m : found) {
            if (inside) pieces++;  // viz: meet
            if (m[2] == 1) inside = !inside;
        }
        return pieces;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(countPieces(x, y));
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

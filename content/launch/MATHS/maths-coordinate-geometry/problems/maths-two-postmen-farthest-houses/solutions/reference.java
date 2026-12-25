import java.io.*;
import java.util.*;

public class Main {
    // house i is (x[i], y[i]) of postman p[i]. Return the distance or -1.
    static long farthestHouses(int n, long[] x, long[] y, int[] p) {
        long low = -1000000000000000000L;
        long[] first = {low, low, low, low};
        long[] second = {low, low, low, low};
        int[] owner = new int[4];
        for (int i = 0; i < n; i++) {
            long u = x[i] + y[i], v = x[i] - y[i];  // viz: house
            long[] values = {u, -u, v, -v};
            for (int d = 0; d < 4; d++) {
                long value = values[d];
                if (value > first[d]) {
                    if (owner[d] != p[i]) second[d] = first[d];
                    first[d] = value;
                    owner[d] = p[i];
                } else if (owner[d] != p[i] && value > second[d]) {
                    second[d] = value;
                }
            }
        }
        long best = -1;
        for (int d = 0; d < 4; d += 2) {
            int e = d + 1;
            if (owner[d] != owner[e]) best = Math.max(best, first[d] + first[e]);
            else best = Math.max(best, Math.max(first[d] + second[e], second[d] + first[e]));
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        long[] y = new long[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
            p[i] = in.nextInt();
        }
        System.out.println(farthestHouses(n, x, y, p));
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

import java.io.*;
import java.util.*;

public class Main {
    static long[] hireCosts(int n, int q, long[] x, long[] fee, long[] rate, long[] p, long[] h) {
        final long big = 4000000000000000000L;
        long[] best = new long[q];
        Arrays.fill(best, big);
        for (int side = 1; side >= -1; side -= 2) {
            final int s = side;
            long[] all = new long[q];
            for (int j = 0; j < q; j++) all[j] = h[j] + s * p[j];
            Arrays.sort(all);
            int size = 0;
            for (int j = 0; j < q; j++) if (size == 0 || all[j] != all[size - 1]) all[size++] = all[j];
            long[] slope = new long[4 * size], base = new long[4 * size];
            Arrays.fill(base, big);
            Integer[] tractors = new Integer[n], farmers = new Integer[q];
            for (int i = 0; i < n; i++) tractors[i] = i;
            for (int j = 0; j < q; j++) farmers[j] = j;
            Arrays.sort(tractors, (a, b) -> Long.compare(s * x[a], s * x[b]));
            Arrays.sort(farmers, (a, b) -> Long.compare(s * p[a], s * p[b]));
            int k = 0;
            for (int j : farmers) {
                while (k < n && s * x[tractors[k]] <= s * p[j]) {
                    int i = tractors[k++];
                    long m = rate[i], b = fee[i] - rate[i] * s * x[i];
                    int node = 1, lo = 0, hi = size - 1;
                    while (true) {
                        int mid = (lo + hi) / 2;
                        if (m * all[mid] + b < slope[node] * all[mid] + base[node]) {
                            long t = m; m = slope[node]; slope[node] = t;
                            t = b; b = base[node]; base[node] = t;
                        }
                        if (lo == hi) break;
                        if (m * all[lo] + b < slope[node] * all[lo] + base[node]) {
                            node = 2 * node;
                            hi = mid;
                        } else {
                            node = 2 * node + 1;
                            lo = mid + 1;
                        }
                    }
                }
                long t = h[j] + s * p[j];
                int at = Arrays.binarySearch(all, 0, size, t);
                int node = 1, lo = 0, hi = size - 1;
                long value = big;
                while (true) {
                    value = Math.min(value, slope[node] * t + base[node]);
                    if (lo == hi) break;
                    int mid = (lo + hi) / 2;
                    if (at <= mid) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
                best[j] = Math.min(best[j], value);  // viz: ask
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] x = new long[n], fee = new long[n], rate = new long[n], p = new long[q], h = new long[q];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            fee[i] = in.nextLong();
            rate[i] = in.nextLong();
        }
        for (int j = 0; j < q; j++) {
            p[j] = in.nextLong();
            h[j] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long v : hireCosts(n, q, x, fee, rate, p, h)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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

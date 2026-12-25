import java.io.*;
import java.util.*;

public class Main {
    // The four arrays are indexed from 0. Return the smallest total cost.
    static long dieselBill(int n, long[] need, long[] price, long[] fee, long[] keep) {
        long[] total = new long[n], slope = new long[4 * n], base = new long[4 * n];
        boolean[] used = new boolean[4 * n];
        long litres = 0;
        for (int i = 0; i < n; i++) total[i] = litres += need[i];
        long dp = 0, kept = 0, weighted = 0, before = 0;
        for (int i = 0; i < n; i++) {
            long m = price[i] - kept;
            long c = dp + fee[i] - m * before - weighted;
            int node = 1, lo = 0, hi = n - 1;
            while (true) {
                if (!used[node]) {
                    used[node] = true;
                    slope[node] = m;
                    base[node] = c;  // viz: line
                    break;
                }
                int mid = (lo + hi) / 2;
                if (m * total[mid] + c < slope[node] * total[mid] + base[node]) {
                    long t = m;
                    m = slope[node];
                    slope[node] = t;
                    t = c;
                    c = base[node];
                    base[node] = t;
                }
                if (lo == hi) break;
                if (m * total[lo] + c < slope[node] * total[lo] + base[node]) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
            weighted += need[i] * kept;
            before = total[i];
            node = 1;
            lo = 0;
            hi = n - 1;
            long best = Long.MAX_VALUE;
            while (used[node]) {
                best = Math.min(best, slope[node] * before + base[node]);
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (i <= mid) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
            long cost = best + weighted;
            dp = need[i] == 0 ? Math.min(dp, cost) : cost;  // viz: day
            kept += keep[i];
        }
        return dp;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] need = new long[n], price = new long[n], fee = new long[n], keep = new long[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextLong();
            price[i] = in.nextLong();
            fee[i] = in.nextLong();
            keep[i] = in.nextLong();
        }
        System.out.println(dieselBill(n, need, price, fee, keep));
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

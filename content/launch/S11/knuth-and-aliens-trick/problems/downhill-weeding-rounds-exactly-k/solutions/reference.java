import java.io.*;
import java.util.*;

public class Main {
    static final long BIG = 1 << 17;

    static long[] solveFee(int n, int[] p, int[] a, long fee) {
        long cost = fee * BIG + 1;
        long[] total = new long[n + 1];
        long[] grow = new long[n + 1];
        Arrays.fill(grow, -cost);
        for (int v = n; v >= 1; v--) {
            long below = total[v];
            long start = a[v] * BIG + below + grow[v];
            long best = Math.max(start, below);
            int up = p[v];
            total[up] += best;
            grow[up] = Math.max(grow[up], start - best);
        }
        long score = total[0];
        long runs = Math.floorMod(-score, BIG);
        return new long[] {(score + runs) / BIG, runs};
    }

    // p and a are indexed from 1; p[i] is for i = 2..n. Return the best profit.
    static long bestRounds(int n, int k, int[] p, int[] a) {
        long low = -100000000, high = 100000000;
        while (low < high) {
            long mid = Math.floorDiv(low + high, 2);
            long runs = solveFee(n, p, a, mid)[1];  // viz: fee
            if (runs <= k) high = mid;
            else low = mid + 1;
        }
        return solveFee(n, p, a, low)[0] + low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n + 1];
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        System.out.println(bestRounds(n, k, p, a));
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

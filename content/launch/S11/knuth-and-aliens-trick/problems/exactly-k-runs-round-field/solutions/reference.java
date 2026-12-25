import java.io.*;
import java.util.*;

public class Main {
    static long solveFee(int[] a, long fee) {
        final long M = 65536, NEG = -(1L << 62);
        long cost = fee * M + 1, best;
        long fr = 0, run = NEG;
        for (int i = 1; i < a.length; i++) {
            long nf = Math.max(fr, run);
            run = Math.max(run, fr - cost) + a[i] * M;
            fr = nf;
        }
        best = Math.max(fr, run);
        fr = NEG;
        run = a[0] * M - cost;
        for (int i = 1; i < a.length; i++) {
            long nf = Math.max(fr, run);
            run = Math.max(run, fr - cost) + a[i] * M;
            fr = nf;
        }
        best = Math.max(best, fr);
        long first = a[0] * M;
        fr = NEG;
        run = NEG;
        for (int i = 1; i < a.length; i++) {
            long nf = Math.max(Math.max(fr, run), first);
            run = Math.max(run, fr - cost) + a[i] * M;
            fr = nf;
            first += a[i] * M;
        }
        return Math.max(best, run);
    }
    // Return the best profit with exactly k runs on the ring a[0..n-1].
    static long bestRuns(int n, int k, int[] a) {
        final long M = 65536;
        long total = 0;
        for (int x : a) total += Math.abs(x);
        long low = -total - 1, high = total + 1;
        while (low < high) {
            long mid = low + (high - low) / 2;
            long score = solveFee(a, mid);  // viz: fee
            long value = (score + M - 1) >> 16;
            long runs = value * M - score;
            if (runs <= k) high = mid;
            else low = mid + 1;
        }
        long value = (solveFee(a, low) + M - 1) >> 16;
        return value + low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestRuns(n, k, a));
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

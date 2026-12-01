import java.io.*;
import java.util.*;

public class Main {
    // Batches finished by minute T, stopping as soon as there are P.
    static long batchesUpTo(long[] t, long T, long P) {
        long got = 0;
        for (long x : t) {
            got += T / x;
            if (got >= P) return got;
        }
        return got;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long P = in.nextLong();
        long[] t = new long[n];
        long fastest = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            fastest = Math.min(fastest, t[i]);
        }
        // "first true": the smallest T with batchesUpTo(T) >= P
        long lo = 1;
        long hi = fastest * P;   // both long: up to 10^18, the fastest machine alone is enough
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long got = batchesUpTo(t, mid, P);   // viz: probe
            if (got >= P) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

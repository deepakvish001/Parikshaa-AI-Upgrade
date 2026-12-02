import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] qs = new int[q];
        int N = 2;
        for (int i = 0; i < q; i++) {
            qs[i] = in.nextInt();
            N = Math.max(N, qs[i]);
        }
        // Sieve of Eratosthenes: composite[x] = true when x is not prime. Crossing starts at p * p.
        boolean[] composite = new boolean[N + 1];
        composite[0] = composite[1] = true;
        for (long p = 2; p * p <= N; p++)
            if (!composite[(int) p])
                for (long m = p * p; m <= N; m += p) composite[(int) m] = true;
        // Prefix maximum: gapAt[x], fromAt[x] = the largest gap between consecutive primes <= x,
        // and the smaller prime of its first pair. gapAt[x] = 0 means fewer than 2 primes <= x.
        int[] gapAt = new int[N + 1], fromAt = new int[N + 1];
        int last = 0, best = 0, bestFrom = 0;
        for (int x = 2; x <= N; x++) {
            if (!composite[x]) {
                if (last > 0 && x - last > best) {  // strictly larger: a tie keeps the earlier pair
                    best = x - last; bestFrom = last;  // viz: record
                }
                last = x;
            }
            gapAt[x] = best;
            fromAt[x] = bestFrom;
        }
        StringBuilder out = new StringBuilder();
        for (int n : qs) {
            if (gapAt[n] == 0) {
                out.append("-1\n");
            } else {
                out.append(gapAt[n]).append(' ').append(fromAt[n]).append(' ').append(fromAt[n] + gapAt[n]).append('\n');  // viz: answer
            }
        }
        System.out.print(out);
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

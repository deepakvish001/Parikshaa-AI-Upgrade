import java.io.*;
import java.util.*;

// Mistake: answers each query with the primes BELOW n (it reads the prefix at n - 1). When n itself
// is a prime that closes a new record gap, that gap is missed: n = 11 prints "2 3 5", not "4 7 11".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] qs = new int[q];
        int N = 2;
        for (int i = 0; i < q; i++) { qs[i] = in.nextInt(); N = Math.max(N, qs[i]); }
        boolean[] composite = new boolean[N + 1];
        composite[0] = composite[1] = true;
        for (long p = 2; p * p <= N; p++)
            if (!composite[(int) p])
                for (long m = p * p; m <= N; m += p) composite[(int) m] = true;
        int[] gapAt = new int[N + 1], fromAt = new int[N + 1];
        int last = 0, best = 0, bestFrom = 0;
        for (int x = 2; x <= N; x++) {
            if (!composite[x]) {
                if (last > 0 && x - last > best) { best = x - last; bestFrom = last; }
                last = x;
            }
            gapAt[x] = best;
            fromAt[x] = bestFrom;
        }
        StringBuilder out = new StringBuilder();
        for (int n : qs) {
            int m = n - 1;
            if (m < 0 || gapAt[m] == 0) out.append("-1\n");
            else out.append(gapAt[m]).append(' ').append(fromAt[m]).append(' ').append(fromAt[m] + gapAt[m]).append('\n');
        }
        System.out.print(out);
    }
}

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

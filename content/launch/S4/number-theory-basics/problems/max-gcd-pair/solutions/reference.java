import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int M = 1;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            M = Math.max(M, a[i]);
        }
        // cnt[v] = how many ribbons have length v (repeats count separately).
        int[] cnt = new int[M + 1];
        for (int v : a) cnt[v]++;
        // The largest d with at least 2 lengths that are multiples of d is the largest gcd of a pair.
        // Walking the multiples d, 2d, 3d, ... for every d costs M/1 + M/2 + ... = O(M log M).
        int best = 1;
        for (int d = M; d >= 1; d--) {
            int multiples = 0;
            for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];  // viz: try
            if (multiples >= 2) {
                best = d;  // viz: found
                break;
            }
        }
        // Any 2 multiples of best have gcd exactly best, so the answer pair is the first 2 of them.
        int i1 = -1, i2 = -1;
        for (int i = 0; i < n && i2 < 0; i++) {
            if (a[i] % best != 0) continue;
            if (i1 < 0) i1 = i; else i2 = i;
        }
        System.out.println(best + " " + (i1 + 1) + " " + (i2 + 1));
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

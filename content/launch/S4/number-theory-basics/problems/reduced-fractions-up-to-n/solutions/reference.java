import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] ns = new int[q];
        int N = 1;
        for (int i = 0; i < q; i++) {
            ns[i] = in.nextInt();
            N = Math.max(N, ns[i]);
        }
        // phi[b] = how many a in 1..b share no factor with b. For every prime p, each multiple m
        // of p loses the fraction 1/p of what it has left.
        int[] phi = new int[N + 1];
        for (int b = 0; b <= N; b++) phi[b] = b;
        for (int p = 2; p <= N; p++)
            if (phi[p] == p)  // still untouched, so p is a prime
                for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
        // pre[b] = phi[2] + ... + phi[b]: up to about 3 * 10^11, so long.
        long[] pre = new long[N + 1];
        for (int b = 2; b <= N; b++) {
            pre[b] = pre[b - 1] + phi[b];  // viz: add
        }
        StringBuilder out = new StringBuilder();
        for (int n : ns) {
            long ans = pre[n];
            out.append(ans).append('\n');  // viz: answer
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

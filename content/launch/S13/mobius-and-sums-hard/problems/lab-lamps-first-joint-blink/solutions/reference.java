import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs i < j whose lamps blink together by second L.
    static long countPairs(int n, long L, int[] a) {
        int top = 1;
        for (int x : a) top = Math.max(top, x);
        int[] cnt = new int[top + 1], mu = new int[top + 1], many = new int[top + 1];
        for (int x : a) cnt[x]++;
        mu[1] = 1;
        for (int i = 1; i <= top; i++)
            if (mu[i] != 0)
                for (int j = 2 * i; j <= top; j += i) mu[j] -= mu[i];
        int[][] parts = new int[top + 1][];  // parts[D]: every d that divides D, d squarefree
        for (int d = 1; d <= top; d++)
            if (mu[d] != 0)
                for (int m = d; m <= top; m += d) many[m]++;
        for (int m = 1; m <= top; m++) {
            parts[m] = new int[many[m]];
            many[m] = 0;
        }
        for (int d = 1; d <= top; d++)
            if (mu[d] != 0)
                for (int m = d; m <= top; m += d) parts[m][many[m]++] = d;
        long ordered = 0;  // pairs (i, j) in both orders, and i = j too
        for (int D = 1; D <= top; D++) {
            int K = top / D;
            long here = 0;
            long[] pre = new long[K + 1];
            for (int u = 1; u <= K; u++) pre[u] = pre[u - 1] + cnt[D * u];
            if (pre[K] > 0) {
                for (int d : parts[D]) {
                    long g = D / d;
                    long T = L * g / ((long) D * D);
                    long found = 0;
                    if (T >= (long) K * K) {
                        found = pre[K] * pre[K];
                    } else {
                        for (int u = 1; u <= K; u++)
                            if (cnt[D * u] > 0) found += cnt[D * u] * pre[(int) Math.min(K, T / u)];
                    }
                    here += mu[d] * found;
                }
            }
            ordered += here;  // viz: divisor
        }
        long alone = 0;
        for (int x : a) if (x <= L) alone++;
        return (ordered - alone) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countPairs(n, L, a));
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

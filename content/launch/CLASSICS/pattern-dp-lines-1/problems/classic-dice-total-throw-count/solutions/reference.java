import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    // Return the number of throws of n dice with k faces that total t, modulo MOD.
    static long countThrows(int n, int k, int t) {
        long[] prev = new long[t + 1];
        prev[0] = 1;
        for (int die = 1; die <= n; die++) {
            long[] cur = new long[t + 1];
            long window = 0;
            for (int s = 1; s <= Math.min(t, die * k); s++) {
                window += prev[s - 1];
                if (s > k) window -= prev[s - k - 1];
                cur[s] = window % MOD;  // viz: cell
            }
            prev = cur;
        }
        return prev[t];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int t = in.nextInt();
        System.out.println(countThrows(n, k, t));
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

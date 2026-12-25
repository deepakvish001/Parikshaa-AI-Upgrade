import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return the number of turned away buyers, added over all queues, mod MOD.
    static long turnedAway(int n, int m, int f) {
        int last = m - f - 1;
        if (last < 0) return 0;
        long len = n + m;
        int top = Math.min(last, n);
        long[] inv = new long[top + 2];
        inv[1] = 1;
        for (int i = 2; i <= top; i++) inv[i] = MOD - (MOD / i) * inv[(int) (MOD % i)] % MOD;
        long term = 1, total = 0;
        for (int j = 0; j <= top; j++) {
            if (j > 0) term = term * (len - j + 1) % MOD * inv[j] % MOD;
            total = (total + term) % MOD;  // viz: level
        }
        return (total + term * (last - top)) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), f = in.nextInt();
        System.out.println(turnedAway(n, m, f));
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

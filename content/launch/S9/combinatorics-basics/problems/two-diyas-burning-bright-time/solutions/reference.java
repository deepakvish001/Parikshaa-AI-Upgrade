import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] fact, inv;

    static long power(long b, long e) {
        long out = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) out = out * b % MOD;
        return out;
    }

    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    static long totalBright(int k, int[] l, int[] r) {
        int n = l.length;
        fact = new long[n + 1];
        inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] starts = l.clone(), ends = r.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        long total = 0;
        int burning = 0, last = 0, s = 0, e = 0;
        while (e < n) {
            boolean isStart = s < n && starts[s] < ends[e];
            int at = isStart ? starts[s++] : ends[e++];
            long ways = (choose(n, k) - choose(n - burning, k) - burning * choose(n - burning, k - 1)) % MOD;
            ways = (ways + MOD) % MOD;
            total = (total + (long) (at - last) * ways) % MOD;  // viz: point
            burning += isStart ? 1 : -1;
            last = at;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(totalBright(k, l, r));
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

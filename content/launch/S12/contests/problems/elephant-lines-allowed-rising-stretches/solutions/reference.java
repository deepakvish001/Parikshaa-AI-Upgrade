import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static int countLineups(int n, int[] sizes) {
        long[] allowed = new long[n + 1], weight = new long[n + 1], fact = new long[n + 1], inverse = new long[n + 1], share = new long[n + 1], ways = new long[n + 1];
        for (int s : sizes) allowed[s] = 1;
        for (int size = 1; size <= n; size++) {
            long value = allowed[size];
            for (int j = 1; j < size; j++)
                if (allowed[j] == 1) value = (value + MOD - weight[size - j]) % MOD;
            weight[size] = value;
        }
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        long base = fact[n], power = MOD - 2, result = 1;
        while (power > 0) {
            if ((power & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            power >>= 1;
        }
        inverse[n] = result;
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        for (int s = 1; s <= n; s++) share[s] = weight[s] * inverse[s] % MOD;
        ways[0] = 1;
        for (int length = 1; length <= n; length++) {
            long value = 0;
            for (int s = 1; s <= length; s++) value = (value + share[s] * ways[length - s]) % MOD;
            ways[length] = value;  // viz: line
        }
        return (int) (ways[n] * fact[n] % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] sizes = new int[m];
        for (int i = 0; i < m; i++) sizes[i] = in.nextInt();
        System.out.println(countLineups(n, sizes));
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

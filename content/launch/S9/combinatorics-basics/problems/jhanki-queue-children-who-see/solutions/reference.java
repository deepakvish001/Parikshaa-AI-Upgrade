import java.io.*;
import java.util.*;

public class Main {
    static long totalViewers(int[] h, int k) {
        final long MOD = 1000000007L;
        int n = h.length;
        long orders = 1;
        for (int i = 2; i <= n; i++) orders = orders * i % MOD;
        long[] inv = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[(int) (MOD % i)] % MOD;
        int[] up = h.clone();
        Arrays.sort(up);
        long total = 0;
        int g = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (g < n && up[n - 1 - g] >= up[i]) g++;
            total = (total + (long) Math.min(k, g) * inv[g]) % MOD;  // viz: child
        }
        return total * orders % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(totalViewers(h, k));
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

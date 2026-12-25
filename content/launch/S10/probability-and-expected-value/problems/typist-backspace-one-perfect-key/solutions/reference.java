import java.io.*;
import java.util.*;

public class Main {
    // Return the n expected times modulo 998244353.
    static long[] timesWithPractice(int n, int[] a) {
        final long MOD = 998244353;
        long[] inv = new long[101];
        inv[1] = 1;
        for (int x = 2; x <= 100; x++) inv[x] = (MOD - (MOD / x) * inv[(int) (MOD % x)] % MOD) % MOD;
        long[] grow = new long[n];
        long[] pull = new long[n];
        long[] before = new long[n];
        long[] result = new long[n];
        long t = 0, done = 0;
        for (int i = 0; i < n; i++) {
            grow[i] = 100 * inv[a[i]] % MOD;
            pull[i] = (100 - a[i]) * inv[a[i]] % MOD;
            before[i] = done;
            t = (grow[i] + pull[i] * t) % MOD;
            done = (done + t) % MOD;  // viz: ahead
        }
        long fixedPart = 0, slope = 0;
        for (int i = n - 1; i >= 0; i--) {
            result[i] = (before[i] + 1 + fixedPart + slope) % MOD;  // viz: back
            fixedPart = (fixedPart + (1 + slope) * grow[i]) % MOD;
            slope = (1 + slope) * pull[i] % MOD;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] result = timesWithPractice(n, a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(result[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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

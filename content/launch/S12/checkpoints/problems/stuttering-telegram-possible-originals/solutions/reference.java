import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 2147483647L;
    static long[] prefix, power;

    static boolean same(int a, int b, int len) {
        long x = (prefix[a + len] - prefix[a] * power[len] % MOD + MOD) % MOD;
        long y = (prefix[b + len] - prefix[b] * power[len] % MOD + MOD) % MOD;
        return x == y;
    }

    // Return the number of different originals that could have become s.
    static int countOriginals(String s) {
        int n = s.length();
        long base = 1000 + System.nanoTime() % 1000000;
        prefix = new long[n + 1];
        power = new long[n + 1];
        power[0] = 1;
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = (prefix[i] * base + s.charAt(i)) % MOD;
            power[i + 1] = power[i] * base % MOD;
        }
        int total = 0;
        for (int len = 1; len <= n / 2; len++) {
            int anchor = 0, last = n - len;
            while (anchor < last) {
                int other = anchor + len;
                if (s.charAt(anchor) != s.charAt(other)) {  // viz: anchor
                    anchor += len;
                    continue;
                }
                int limit = last - anchor, right = 1, step = 1;
                while (right + step <= limit && same(anchor + right, other + right, step)) {
                    right += step;
                    step *= 2;
                }
                while (step > 1) {
                    step /= 2;
                    if (right + step <= limit && same(anchor + right, other + right, step)) right += step;
                }
                int reach = Math.min(anchor, len);
                int low = 0;
                step = 1;
                while (low + step <= reach && same(anchor - low - step, other - low - step, step)) {
                    low += step;
                    step *= 2;
                }
                while (step > 1) {
                    step /= 2;
                    if (low + step <= reach && same(anchor - low - step, other - low - step, step)) low += step;
                }
                if (low + right >= len) total++;  // viz: found
                anchor = ((anchor + right) / len + 1) * len;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(countOriginals(s));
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

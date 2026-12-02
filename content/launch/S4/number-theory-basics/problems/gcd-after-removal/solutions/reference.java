import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n + 2];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // pre[i] = gcd(a[1..i]), suf[i] = gcd(a[i..n]). The empty gcd is 0, because gcd(0, x) = x.
        long[] pre = new long[n + 2];
        long[] suf = new long[n + 2];
        for (int i = 1; i <= n; i++) pre[i] = gcdOf(pre[i - 1], a[i]);
        for (int i = n; i >= 1; i--) suf[i] = gcdOf(suf[i + 1], a[i]);
        long[] res = new long[n + 1];
        int bestI = 0;
        long bestG = 0;
        for (int i = 1; i <= n; i++) {
            // Everything except a[i] is a[1..i-1] together with a[i+1..n].
            long g = gcdOf(pre[i - 1], suf[i + 1]);
            res[i] = g;  // viz: skip
            if (g > bestG) {  // strictly larger: on a tie the smaller i stays
                bestG = g;
                bestI = i;  // viz: best
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (i > 1) out.append(' ');
            out.append(res[i]);
        }
        out.append('\n').append(bestI).append(' ').append(bestG).append('\n');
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

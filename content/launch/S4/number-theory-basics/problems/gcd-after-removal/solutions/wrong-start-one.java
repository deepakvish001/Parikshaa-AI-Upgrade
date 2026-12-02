import java.io.*;
import java.util.*;

// Mistake: the empty gcd is taken as 1, the way an empty product is 1. So pre[0] = 1 and
// suf[n + 1] = 1, and since gcd(1, x) = 1, every prefix, every suffix and every answer is 1.
// The empty gcd must be 0, because gcd(0, x) = x.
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
        long[] pre = new long[n + 2];
        long[] suf = new long[n + 2];
        pre[0] = 1;
        suf[n + 1] = 1;
        for (int i = 1; i <= n; i++) pre[i] = gcdOf(pre[i - 1], a[i]);
        for (int i = n; i >= 1; i--) suf[i] = gcdOf(suf[i + 1], a[i]);
        StringBuilder out = new StringBuilder();
        int bestI = 0;
        long bestG = 0;
        for (int i = 1; i <= n; i++) {
            long g = gcdOf(pre[i - 1], suf[i + 1]);
            if (i > 1) out.append(' ');
            out.append(g);
            if (g > bestG) {
                bestG = g;
                bestI = i;
            }
        }
        out.append('\n').append(bestI).append(' ').append(bestG).append('\n');
        System.out.print(out);
    }
}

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

import java.io.*;
import java.util.*;

public class Main {
    // {r, m}: t % m == r, or only t == r when m == 0; null has no night up to T.
    static long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    static long[] merge(long[] a, long[] b, long T) {
        if (a == null || b == null) return null;
        long r = a[0], m = a[1], s = b[0], w = b[1];
        if (m == 0) return (w == 0 ? r == s : r % w == s) ? a : null;
        if (w == 0) return s % m == r ? b : null;
        long g = gcd(m, w);
        if ((s - r) % g != 0) return null;
        long step = w / g;
        long u = m / g % step, v = step, x0 = 1, x1 = 0;
        while (v != 0) {
            long q = u / v;
            long t = u - q * v;
            u = v;
            v = t;
            t = x0 - q * x1;
            x0 = x1;
            x1 = t;
        }
        long c = (s - r) / g % step, inv = x0 % step, k;
        if (step < 3000000000L) k = c * inv % step;
        else k = java.math.BigInteger.valueOf(c).multiply(java.math.BigInteger.valueOf(inv)).mod(java.math.BigInteger.valueOf(step)).longValue();
        if (k < 0) k += step;
        if (k > (T - r) / m) return null;
        long x = r + k * m;
        long period = m <= T / step ? m * step : 0;
        return new long[] {x, period};
    }

    static long firstNight(int n, int k, long T, int[] p, int[] start, int[] want) {
        int[] cycle = new int[n], place = new int[n], length = new int[n];
        java.util.Arrays.fill(cycle, -1);
        int cycles = 0;
        for (int i = 0; i < n; i++) {
            if (cycle[i] >= 0) continue;
            int c = 0;
            for (int x = i; cycle[x] < 0; x = p[x] - 1) {
                cycle[x] = cycles;
                place[x] = c++;
            }
            length[cycles++] = c;
        }
        long[][] cards = new long[k][];
        long[][] suffix = new long[k + 1][];
        for (int j = 0; j < k; j++) {
            int s = start[j] - 1, w = want[j] - 1;
            if (cycle[s] != cycle[w]) continue;
            int len = length[cycle[s]];
            long r = (place[w] - place[s] + len) % len;  // viz: card
            if (r <= T) cards[j] = new long[] {r, len <= T ? len : 0};
        }
        suffix[k] = new long[] {0, 1};
        for (int j = k - 1; j >= 0; j--) suffix[j] = merge(cards[j], suffix[j + 1], T);
        long[] before = {0, 1};
        long best = -1;
        for (int j = 0; j < k; j++) {
            long[] rest = merge(before, suffix[j + 1], T);  // viz: skip
            if (rest != null && (best < 0 || rest[0] < best)) best = rest[0];
            before = merge(before, cards[j], T);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long T = in.nextLong();
        int[] p = new int[n], start = new int[k], want = new int[k];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        for (int j = 0; j < k; j++) {
            start[j] = in.nextInt();
            want[j] = in.nextInt();
        }
        System.out.println(firstNight(n, k, T, p, start, want));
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

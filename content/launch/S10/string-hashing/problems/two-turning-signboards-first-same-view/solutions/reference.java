import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1, BASE = 131542391;

    static long mulm(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long r = (lo & MOD) + ((lo >>> 61) | (hi << 3));
        return r >= MOD ? r - MOD : r;
    }

    static long[] windows(String s, int w) {
        int n = s.length();
        long[] h = new long[n + w + 1], out = new long[n];
        long top = 1;
        for (int i = 0; i < n + w; i++) h[i + 1] = (mulm(h[i], BASE) + s.charAt(i % n)) % MOD;
        for (int i = 0; i < w; i++) top = mulm(top, BASE);
        for (int i = 0; i < n; i++) out[i] = (h[i + w] + MOD - mulm(h[i], top)) % MOD;
        return out;
    }

    static long inverseOf(long a, long mod) {
        long r0 = mod, r1 = a % mod, t0 = 0, t1 = 1;
        while (r1 != 0) {
            long q = r0 / r1, r = r0 - q * r1, t = t0 - q * t1;
            r0 = r1;
            r1 = r;
            t0 = t1;
            t1 = t;
        }
        return (t0 % mod + mod) % mod;
    }

    static long firstMatch(String a, String b, int w) {
        int n = a.length(), m = b.length(), g = n, y = m;
        while (y != 0) {
            int r = g % y;
            g = y;
            y = r;
        }
        long step = m / g, inverse = inverseOf(n / g, step);
        long[] ha = windows(a, w), hb = windows(b, w);
        HashMap<Long, ArrayList<Long>>[] keys = new HashMap[g];
        for (int j = 0; j < m; j++) {
            if (keys[j % g] == null) keys[j % g] = new HashMap<>();
            keys[j % g].computeIfAbsent(hb[j], x -> new ArrayList<>()).add(j / g * inverse % step);
        }
        for (HashMap<Long, ArrayList<Long>> group : keys)
            for (ArrayList<Long> list : group.values()) Collections.sort(list);
        long best = -1;
        for (int i = 0; i < n; i++) {
            ArrayList<Long> found = keys[i % g].get(ha[i]);
            if (found == null) continue;
            long u = i / g * inverse % step;
            int at = Collections.binarySearch(found, u);  // viz: near
            if (at < 0) at = -at - 1;
            long t = i + (long) n * ((found.get(at % found.size()) - u + step) % step);
            if (best < 0 || t < best) {
                best = t;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        in.nextInt();
        int w = in.nextInt();
        String a = in.next(), b = in.next();
        System.out.println(firstMatch(a, b, w));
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

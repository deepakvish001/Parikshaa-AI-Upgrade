import java.io.*;
import java.util.*;

public class Main {
    // A key made of 2 longs: the 2 endpoint codes. equals and hashCode must both use both fields.
    static final class Seg {
        final long a, b;

        Seg(long a, long b) { this.a = a; this.b = b; }

        @Override
        public boolean equals(Object o) {
            if (!(o instanceof Seg)) return false;
            Seg s = (Seg) o;
            return a == s.a && b == s.b;
        }

        @Override
        public int hashCode() {
            long h = a * 0x9E3779B97F4A7C15L + b;
            return (int) (h ^ (h >>> 32));
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // 1 endpoint -> 1 long: shift into 0..2 * 10^9, base W = 2 * 10^9 + 1, at most about 4 * 10^18.
        final long OFF = 1000000000L, W = 2000000001L;
        HashMap<Seg, Integer> cnt = new HashMap<>(2 * n + 1);
        long pairs = 0;  // up to about 5 * 10^9: long
        for (int i = 0; i < n; i++) {
            long x1 = in.nextLong(), y1 = in.nextLong(), x2 = in.nextLong(), y2 = in.nextLong();
            long p = (x1 + OFF) * W + (y1 + OFF);
            long q = (x2 + OFF) * W + (y2 + OFF);
            if (q < p) {
                long t = p; p = q; q = t;  // viz: flip
            }
            Seg key = new Seg(p, q);
            int c = cnt.getOrDefault(key, 0);
            pairs += c;  // viz: match
            cnt.put(key, c + 1);
        }
        System.out.println(pairs);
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

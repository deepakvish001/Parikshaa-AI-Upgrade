import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    static long[] h, pw;
    static char[] s;

    static boolean same(int x, int y, int len) {
        long a = h[x + len] - mulmod(h[x], pw[len]);
        long b = h[y + len] - mulmod(h[y], pw[len]);
        return (a < 0 ? a + MODP : a) == (b < 0 ? b + MODP : b);
    }

    static int ahead(int x, int y, int cap) {
        if (cap <= 0 || s[x] != s[y]) return 0;
        int lo = 1, hi = cap;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (same(x, y, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    static int behind(int x, int y, int cap) {
        if (cap <= 0 || s[x - 1] != s[y - 1]) return 0;
        int lo = 1, hi = cap;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (same(x - mid, y - mid, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    // Return {L, start} of the first echo of the largest half, or {0, 0}.
    static int[] longestEcho(String text) {
        s = text.toCharArray();
        int n = s.length;
        long base = 500 + new Random().nextInt(Integer.MAX_VALUE - 1000);
        h = new long[n + 1];
        pw = new long[n + 1];
        pw[0] = 1;
        for (int i = 0; i < n; i++) {
            h[i + 1] = (mulmod(h[i], base) + s[i]) % MODP;
            pw[i + 1] = mulmod(pw[i], base);
        }
        for (int half = n / 2; half >= 1; half--) {
            for (int x = 0; x < n - half; x += half) {
                int y = x + half;
                int right = Math.min(half, n - y), left = Math.min(half, x);
                int f0 = ahead(x, y, right);  // viz: front
                int f1 = f0 == right ? f0 : f0 + 1 + ahead(x + f0 + 1, y + f0 + 1, right - f0 - 1);
                int b0 = behind(x, y, left);
                int b1 = b0 == left ? b0 : b0 + 1 + behind(x - b0 - 1, y - b0 - 1, left - b0 - 1);  // viz: back
                int best = -1;
                int d = Math.min(b0, half - 1);
                if (d >= half - f1) best = d;
                d = Math.min(b1, half - 1);
                if (d >= half - f0 && d > best) best = d;
                if (best >= 0) return new int[] {half, x - best + 1};
            }
        }
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String text = in.next();
        int[] answer = longestEcho(text);
        System.out.println(answer[0] + " " + answer[1]);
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

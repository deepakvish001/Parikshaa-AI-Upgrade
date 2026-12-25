import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    static long[] pw, hp, hl;

    static boolean same(int at, int j, int len) {
        long a = hp[at + len] - mulmod(hp[at], pw[len]);
        long b = hl[j + len] - mulmod(hl[j], pw[len]);
        return (a < 0 ? a + MODP : a) == (b < 0 ? b + MODP : b);
    }

    // Return {number of good starts, smallest good start or 0}.
    static int[] blotMatches(String proof, String line, int k, int w) {
        int n = proof.length(), m = line.length();
        long base = 500 + new Random().nextInt(Integer.MAX_VALUE - 1000);
        pw = new long[n + 1];
        hp = new long[n + 1];
        hl = new long[m + 1];
        pw[0] = 1;
        for (int i = 0; i < n; i++) {
            pw[i + 1] = mulmod(pw[i], base);
            hp[i + 1] = (mulmod(hp[i], base) + proof.charAt(i)) % MODP;
        }
        for (int i = 0; i < m; i++) hl[i + 1] = (mulmod(hl[i], base) + line.charAt(i)) % MODP;
        int total = 0, first = 0;
        for (int i = 0; i + m <= n; i++) {
            int j = 0, left = k;
            boolean good = true;
            while (j < m) {
                int at = i + j;
                if (proof.charAt(at) == line.charAt(j)) {
                    int lo = 1, hi = m - j;
                    if (same(at, j, hi)) break;
                    hi--;
                    while (lo < hi) {
                        int mid = (lo + hi + 1) / 2;
                        if (same(at, j, mid)) lo = mid;
                        else hi = mid - 1;
                    }
                    j += lo;
                }
                if (left == 0) {
                    good = false;
                    break;
                }
                left--;  // viz: blot
                j += w;
            }
            if (good) {
                total++;
                if (first == 0) first = i + 1;  // viz: good
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), w = in.nextInt();
        String proof = in.next(), line = in.next();
        int[] answer = blotMatches(proof, line, k, w);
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

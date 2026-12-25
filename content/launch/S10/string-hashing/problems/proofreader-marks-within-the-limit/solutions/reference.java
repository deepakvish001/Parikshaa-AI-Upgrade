import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1;
    static char[] S, T;
    static long[] PW, HS, HT;

    static long mulm(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long r = (lo & MOD) + ((lo >>> 61) | (hi << 3));
        return r >= MOD ? r - MOD : r;
    }

    static long[] hashes(char[] s) {
        long[] h = new long[s.length + 1];
        for (int i = 0; i < s.length; i++) h[i + 1] = (mulm(h[i], 131542391) + s[i]) % MOD;
        return h;
    }

    static int slide(int x, int y) {
        int lo = 0, hi = Math.min(S.length - x, T.length - y);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            long a = (HS[x + mid] + MOD - mulm(HS[x], PW[mid])) % MOD;
            long b = (HT[y + mid] + MOD - mulm(HT[y], PW[mid])) % MOD;
            if (a == b) lo = mid;
            else hi = mid - 1;
        }
        return x + lo;
    }

    static int fewestMarks(String s, String t, int k) {
        S = s.toCharArray();
        T = t.toCharArray();
        int n = S.length, m = T.length, goal = n - m;
        if (Math.abs(goal) > k) return -1;
        PW = new long[Math.max(n, m) + 1];
        PW[0] = 1;
        for (int i = 1; i < PW.length; i++) PW[i] = mulm(PW[i - 1], 131542391);
        HS = hashes(S);
        HT = hashes(T);
        final int none = -1000000000, mid = k + 2;
        int[] last = new int[2 * k + 5], now = new int[2 * k + 5];
        Arrays.fill(last, none);
        Arrays.fill(now, none);
        last[mid] = slide(0, 0);
        if (goal == 0 && last[mid] == n) return 0;
        for (int e = 1; e <= k; e++) {
            for (int d = -e; d <= e; d++) {
                if (d < -m || d > n) continue;
                int here = last[mid + d];
                int x = Math.max(here + 1, Math.max(last[mid + d - 1] + 1, last[mid + d + 1]));
                if (here >= 0) {
                    int y = here - d;
                    if (here + 1 < n && y + 1 < m && S[here] == T[y + 1] && S[here + 1] == T[y]) x = Math.max(x, here + 2);
                }
                x = Math.min(x, Math.min(n, m + d));
                if (x < 0 || x < d) continue;
                now[mid + d] = slide(x, x - d);  // viz: reach
            }
            System.arraycopy(now, 0, last, 0, now.length);
            if (last[mid + goal] == n) {
                return e;  // viz: done
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String s = in.next(), t = in.next();
        System.out.println(fewestMarks(s, t, k));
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

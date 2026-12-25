import java.io.*;
import java.util.*;

public class Main {
    static final long M1 = 1000000007L, M2 = 998244353L;
    static long[] h1, h2, w1, w2;

    static boolean same(int a, int b, int len) {
        long x = (h1[a + len] - h1[a] * w1[len] - h1[b + len] + h1[b] * w1[len]) % M1;
        if (x != 0) return false;
        long y = (h2[a + len] - h2[a] * w2[len] - h2[b + len] + h2[b] * w2[len]) % M2;
        return y == 0;
    }

    static int nextBad(char[] s, int i, int end, int p) {
        if (i >= end) return end;
        if (s[i] != s[i + p]) return i;
        int low = 1, high = end - i;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (same(i, i + p, mid)) low = mid;
            else high = mid - 1;
        }
        return i + low;
    }

    // queries[k] = {l, r, p}, positions from 1.
    static boolean[] checkLog(String log, int[][] queries) {
        char[] s = log.toCharArray();
        int n = s.length;
        long seed = System.nanoTime();
        long b1 = 300 + Math.floorMod(seed, 900000000L), b2 = 300 + Math.floorMod(seed * 31 + 7, 900000000L);
        h1 = new long[n + 1];
        h2 = new long[n + 1];
        w1 = new long[n + 1];
        w2 = new long[n + 1];
        w1[0] = w2[0] = 1;
        for (int i = 0; i < n; i++) {
            h1[i + 1] = (h1[i] * b1 + s[i]) % M1;
            h2[i + 1] = (h2[i] * b2 + s[i]) % M2;
            w1[i + 1] = w1[i] * b1 % M1;
            w2[i + 1] = w2[i] * b2 % M2;
        }
        boolean[] answers = new boolean[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int l = queries[k][0], r = queries[k][1], p = queries[k][2];
            int start = l - 1, end = r - p, found = 0, at = start;
            int[] bad = new int[3];
            while (found < 3) {
                at = nextBad(s, at, end, p);  // viz: seek
                if (at >= end) break;
                bad[found++] = at;
                at++;
            }
            boolean ok = false;
            if (found == 0) ok = true;
            else if (found == 1) ok = bad[0] - p < start || bad[0] + 2 * p >= r;
            else if (found == 2) ok = bad[1] == bad[0] + p && s[bad[0]] == s[bad[0] + 2 * p];
            answers[k] = ok;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String log = in.next();
        int[][] queries = new int[q][3];
        for (int k = 0; k < q; k++) {
            for (int j = 0; j < 3; j++) queries[k][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (boolean ok : checkLog(log, queries)) out.append(ok ? "YES" : "NO").append('\n');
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

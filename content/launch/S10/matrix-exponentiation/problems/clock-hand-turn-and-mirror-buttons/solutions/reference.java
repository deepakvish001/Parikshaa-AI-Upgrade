import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // out[(i + j) % m] += a[i] * b[j]
    static void conv(long[] a, long[] b, long[] out) {
        int m = a.length;
        for (int i = 0; i < m; i++) {
            if (a[i] == 0) continue;
            for (int j = 0, at = i; j < m; j++) {
                out[at] += a[i] * b[j] % MOD;
                if (++at == m) at = 0;
            }
        }
    }

    static long[] flip(long[] a) {
        int m = a.length;
        long[] r = new long[m];
        for (int i = 0; i < m; i++) r[i] = a[(m - i) % m];
        return r;
    }

    static void reduce(long[] a) {
        for (int i = 0; i < a.length; i++) a[i] %= MOD;
    }

    // buttons[i] = {kind, d}: kind 0 turns by d, kind 1 mirrors with d.
    static long[] handCounts(int m, int s, long n, int[][] buttons) {
        long[] turn = new long[m], mirror = new long[m], v = new long[m];
        for (int[] p : buttons) (p[0] == 1 ? mirror : turn)[p[1]]++;
        v[s] = 1;
        for (long e = n; e > 0; e >>= 1) {
            if ((e & 1) == 1) {
                long[] next = new long[m];
                conv(v, turn, next);
                conv(flip(v), mirror, next);  // viz: apply
                reduce(next);
                v = next;
            }
            long[] t = new long[m], f = new long[m];
            conv(turn, turn, t);
            conv(flip(mirror), mirror, t);
            conv(mirror, turn, f);
            conv(flip(turn), mirror, f);  // viz: double
            reduce(t);
            reduce(f);
            turn = t;
            mirror = f;
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), s = in.nextInt();
        long n = in.nextLong();
        int b = in.nextInt();
        int[][] buttons = new int[b][2];
        for (int i = 0; i < b; i++) {
            buttons[i][0] = in.nextInt();
            buttons[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : handCounts(m, s, n, buttons)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

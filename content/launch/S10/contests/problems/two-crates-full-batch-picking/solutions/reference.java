import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i] are the crates of shelf i + 1. Return {count, shelf, m}, or {0, 0, 0}.
    static long[] winningMoves(int n, long k, long[] a, long[] b) {
        long[] value = new long[n], base = new long[n], top = new long[n];
        long total = 0;
        long[] chain = new long[200];
        for (int i = 0; i < n; i++) {
            long big = Math.max(a[i], b[i]), small = Math.min(a[i], b[i]);
            int len = 0;
            while (small != 0) {
                chain[len++] = big / small;
                long rest = big % small;
                big = small;
                small = rest;
            }
            long v = 0, h = 0;
            for (int j = len - 1; j >= 0; j--) {
                h = v;
                long r = chain[j] % (k + 1);
                v = r == 0 ? h : (r <= h ? r - 1 : r);  // viz: level
            }
            value[i] = v;
            base[i] = h;
            top[i] = chain[0];
            total ^= v;
        }
        long[] out = {0, 0, 0};
        if (total == 0) return out;
        for (int i = 0; i < n; i++) {
            long want = value[i] ^ total, q = top[i];
            if (want > k) continue;
            long place = want == base[i] ? 0 : (want < base[i] ? want + 1 : want);
            if (place >= q) continue;
            long j = q - 1 - (q - 1 - place) % (k + 1);
            if (q - j > k) continue;
            if (out[0] == 0) {
                out[1] = i + 1;
                out[2] = q - j;
            }
            out[0]++;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        long[] r = winningMoves(n, k, a, b);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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

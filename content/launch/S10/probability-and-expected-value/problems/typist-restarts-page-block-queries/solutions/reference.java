import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long[] typingTimes(int[] t, int[] a, int[][] jobs) {
        int n = t.length;
        long[] inverse = new long[101];
        for (int x = 1; x <= 100; x++) inverse[x] = 100 * power(x, M - 2) % M;
        long percent = power(100, M - 2), shrink = 1;
        long[] grow = new long[n + 1], total = new long[n + 1];
        grow[0] = 1;
        for (int i = 0; i < n; i++) {
            total[i + 1] = (total[i] + t[i] * shrink) % M;  // viz: line
            grow[i + 1] = grow[i] * inverse[a[i]] % M;
            shrink = shrink * a[i] % M * percent % M;
        }
        long[] answers = new long[jobs.length];
        for (int j = 0; j < jobs.length; j++) {
            int l = jobs[j][0], r = jobs[j][1];
            answers[j] = grow[r] * (total[r] - total[l - 1] + M) % M;  // viz: job
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] t = new int[n], a = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] jobs = new int[q][];
        for (int j = 0; j < q; j++) jobs[j] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (long x : typingTimes(t, a, jobs)) out.append(x).append('\n');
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

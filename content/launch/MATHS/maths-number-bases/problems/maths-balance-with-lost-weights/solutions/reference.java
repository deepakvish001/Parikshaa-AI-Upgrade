import java.io.*;
import java.util.*;

public class Main {
    // lost has the lost exponents, w the parcel weights. Return the answers in order.
    static long[] nextWeights(int[] lost, long[] w) {
        boolean[] broken = new boolean[36];
        for (int e : lost) broken[e] = true;
        long[] res = new long[w.length];
        for (int i = 0; i < w.length; i++) {
            long x = w[i];
            int[] d = new int[36];
            long v = x;
            for (int j = 0; v > 0; j++) {
                int r = (int) (v % 3);
                if (r == 2) r = -1;
                d[j] = r;  // viz: digit
                v = (v - r) / 3;
            }
            int top = -1;
            for (int k = 0; k < 31; k++)
                if (broken[k] && d[k] != 0) top = k;
            if (top >= 0) {
                int p = top;
                if (d[top] == -1) {
                    d[p] = 0;
                } else {
                    p = top + 1;
                    while (broken[p] || d[p] == 1) p++;
                    d[p]++;
                }
                for (int k = 0; k < p; k++) d[k] = broken[k] ? 0 : -1;
                x = 0;
                long power = 1;
                for (int k = 0; k < 36; k++) {
                    x += d[k] * power;
                    power *= 3;
                }
            }
            res[i] = x;  // viz: answer
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int t = in.nextInt();
        int[] lost = new int[m];
        for (int i = 0; i < m; i++) lost[i] = in.nextInt();
        long[] w = new long[t];
        for (int i = 0; i < t; i++) w[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long v : nextWeights(lost, w)) out.append(v).append('\n');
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

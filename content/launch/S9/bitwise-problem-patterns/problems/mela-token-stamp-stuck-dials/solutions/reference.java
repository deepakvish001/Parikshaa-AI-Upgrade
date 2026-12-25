import java.io.*;
import java.util.*;

public class Main {
    // p is the dial string. Return for every x[i] the smallest matching number that is at least x[i], or -1.
    static long[] firstTokens(String p, int q, long[] x) {
        int size = p.length();
        long one = 0, open = 0;
        for (int i = 0; i < size; i++) {
            one = one * 2 + (p.charAt(i) == '1' ? 1 : 0);
            open = open * 2 + (p.charAt(i) == '?' ? 1 : 0);
        }
        long[] result = new long[q];
        for (int i = 0; i < q; i++) {
            long v = x[i], bad = (v ^ one) & ~open, best = -1;
            if (bad == 0 && (v >> size) == 0) {
                best = v;
            } else {
                for (int b = 0; b < size; b++) {
                    if (((v >> b) & 1) == 0 && (((open | one) >> b) & 1) == 1 && (bad >> (b + 1)) == 0) {
                        best = ((v >> (b + 1)) << (b + 1)) | (1L << b) | (one & ((1L << b) - 1));
                        break;
                    }
                }
            }
            result[i] = best;  // viz: ask
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        int q = in.nextInt();
        long[] x = new long[q];
        for (int i = 0; i < q; i++) x[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long a : firstTokens(p, q, x)) out.append(a).append('\n');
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

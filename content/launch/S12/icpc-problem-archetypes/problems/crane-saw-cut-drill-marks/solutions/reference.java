import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long evenCut(long[] xs, long[] ys) {
        int n = xs.length;
        long[] area = new long[n];
        long[] edge = new long[n];
        for (int k = 1; k < n; k++) {
            area[k] = area[k - 1] + xs[k - 1] * ys[k] - ys[k - 1] * xs[k];  // viz: walk
            edge[k] = edge[k - 1] + common(xs[k] - xs[k - 1], ys[k] - ys[k - 1]);
        }
        long whole = area[n - 1] + xs[n - 1] * ys[0] - ys[n - 1] * xs[0];
        long around = edge[n - 1] + common(xs[0] - xs[n - 1], ys[0] - ys[n - 1]);
        long inside = (whole - around) / 2 + 1;
        long best = Long.MAX_VALUE;
        int j = 2;
        for (int i = 0; i < n - 2; i++) {
            int last = i == 0 ? n - 2 : n - 1;
            if (j < i + 2) j = i + 2;
            long base = -area[i] + edge[i] + 1;
            while (j < last && base + area[j] + xs[j] * ys[i] - ys[j] * xs[i] - edge[j] < inside) j++;
            for (int c = j - 1; c <= j; c++) {
                if (c >= i + 2) {
                    long gap = Math.abs(base + area[c] + xs[c] * ys[i] - ys[c] * xs[i] - edge[c] - inside);  // viz: cut
                    best = Math.min(best, gap);
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n];
        long[] ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        System.out.println(evenCut(xs, ys));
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

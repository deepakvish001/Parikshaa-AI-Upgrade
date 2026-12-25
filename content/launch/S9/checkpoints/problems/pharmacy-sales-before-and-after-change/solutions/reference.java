import java.io.*;
import java.util.*;

public class Main {
    static int[] d = new int[100005];
    static long extra = 0;

    static void change(int code, int by) {
        int old = d[code];
        d[code] = old + by;
        extra += Math.max(old + by, 0) - Math.max(old, 0);
    }

    // a[0..n-1] are the codes. Return {smallest difference, number of moments with it}.
    static long[] calmest(int n, int w, int[] a) {
        for (int i = 0; i < w; i++) {
            change(a[i], -1);
            change(a[i + w], 1);
        }
        long best = extra;
        long times = 1;
        for (int p = w + 1; p <= n - w; p++) {
            change(a[p - w - 1], 1);
            change(a[p - 1], -2);
            change(a[p + w - 1], 1);  // viz: slide
            if (extra < best) {
                best = extra;
                times = 1;
            } else if (extra == best) {
                times++;
            }
        }
        return new long[] {best, times};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] res = calmest(n, w, a);
        System.out.println(res[0] + " " + res[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    // Return the number of groups whose gcd times length is at least t.
    static long countGroups(int[] a, long t) {
        long[] g = new long[64];
        int[] first = new int[64], last = new int[64];
        int size = 0;
        long total = 0;
        for (int r = 0; r < a.length; r++) {
            g[size] = a[r];
            first[size] = r;
            last[size] = r;
            size++;
            int kept = 0;
            for (int i = 0; i < size; i++) {
                long h = g[i], y = a[r];
                while (y != 0) {
                    long rest = h % y;
                    h = y;
                    y = rest;
                }
                if (kept > 0 && g[kept - 1] == h) {
                    last[kept - 1] = last[i];
                } else {
                    g[kept] = h;
                    first[kept] = first[i];
                    last[kept] = last[i];
                    kept++;
                }
            }
            size = kept;
            for (int i = 0; i < size; i++) {
                long need = (t + g[i] - 1) / g[i];
                long limit = Math.min(last[i], r - need + 1);
                if (limit >= first[i]) total += limit - first[i] + 1;  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countGroups(a, t));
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

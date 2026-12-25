import java.io.*;
import java.util.*;

public class Main {
    static final long SCALE = 1L << 28;
    static long mergeCount(long[] v, long[] t, int l, int r) {
        if (r - l < 2) return 0;
        int mid = (l + r) / 2;
        long total = mergeCount(v, t, l, mid) + mergeCount(v, t, mid, r);
        int i = l, j = mid, o = l;
        while (i < mid && j < r) {
            if (v[i] < v[j]) t[o++] = v[i++];
            else { total += mid - i; t[o++] = v[j++]; }
        }
        while (i < mid) t[o++] = v[i++];
        while (j < r) t[o++] = v[j++];
        for (int x = l; x < r; x++) v[x] = t[x];
        return total;
    }
    // Return {p, q} with the time p / q of the k-th overtake, or {-1, -1}.
    static long[] kthOvertake(int[] a, int[] b, long k) {
        int n = a.length;
        long[] lines = new long[n];
        for (int i = 0; i < n; i++) lines[i] = a[i] * 100000L + b[i];  // viz: line
        java.util.Arrays.sort(lines);
        long same = 0, run = 1;
        for (int i = 1; i < n; i++) {
            run = lines[i] == lines[i - 1] ? run + 1 : 1;
            same += run - 1;
        }
        long[] v = new long[n], t = new long[n];
        long low = 1, high = 1000000 * SCALE;
        for (int i = 0; i < n; i++) v[i] = lines[i] / 100000 * SCALE + lines[i] % 100000 * high;
        if (mergeCount(v, t, 0, n) - same < k) return new long[] {-1, -1};
        while (low < high) {
            long mid = (low + high) / 2;
            for (int i = 0; i < n; i++) v[i] = lines[i] / 100000 * SCALE + lines[i] % 100000 * mid;
            if (mergeCount(v, t, 0, n) - same >= k) high = mid;
            else low = mid + 1;
        }
        long q = 1;
        while ((low % SCALE) * q % SCALE >= q) q++;  // viz: try
        return new long[] {low / SCALE * q + (low % SCALE) * q / SCALE, q};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] found = kthOvertake(a, b, k);
        if (found[0] < 0) System.out.println(-1);
        else System.out.println(found[0] + " " + found[1]);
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

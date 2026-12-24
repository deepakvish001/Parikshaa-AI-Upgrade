import java.io.*;
import java.util.*;

public class Main {
    static long countCombos(int lo, int hi, int[] coverModel, int[] coverPrice, int[] guardModel, int[] guardPrice) {
        long[] covers = new long[coverModel.length];
        for (int i = 0; i < covers.length; i++) covers[i] = coverModel[i] * 100000L + coverPrice[i];
        long[] all = new long[guardModel.length];
        for (int i = 0; i < all.length; i++) all[i] = guardModel[i] * 100000L + guardPrice[i];
        Arrays.sort(covers);
        Arrays.sort(all);
        int[] start = new int[1002];
        for (int model : guardModel) start[model + 1]++;
        for (int k = 1; k <= 1001; k++) start[k] += start[k - 1];
        long total = 0;
        int upper = 0, lower = 0, last = 0;
        for (long cover : covers) {
            int model = (int) (cover / 100000);
            long x = cover % 100000;
            if (model != last) {
                upper = lower = start[model + 1];
                last = model;
            }
            while (upper > start[model] && x + all[upper - 1] % 100000 > hi) upper--;
            while (lower > start[model] && x + all[lower - 1] % 100000 >= lo) lower--;
            total += upper - lower;  // viz: count
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] a = new int[n], b = new int[n], c = new int[m], d = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        for (int i = 0; i < m; i++) d[i] = in.nextInt();
        System.out.println(countCombos(lo, hi, a, b, c, d));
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

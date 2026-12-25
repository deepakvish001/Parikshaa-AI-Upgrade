import java.io.*;
import java.util.*;

public class Main {
    static double bestPrize(int[] a, long k) {
        int n = a.length;
        Arrays.sort(a);
        long[] suffix = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + a[i];
        double value = (double) suffix[0] / n;
        long left = k - 1;
        int c = 0;
        while (left > 0) {
            while (c < n && a[c] <= value) c++;  // viz: pass
            if (c == n) break;
            double target = (double) suffix[c] / (n - c);
            long steps = left;
            if (target > a[c] && c > 0) {
                double ratio = (target - a[c]) / (target - value);
                double need = Math.ceil(Math.log(ratio) / Math.log1p(-(double) (n - c) / n));
                if (need < (double) left) steps = Math.max(1L, (long) need);
            }
            value = target - (target - value) * Math.pow((double) c / n, (double) steps);  // viz: jump
            left -= steps;
        }
        return value;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.printf("%.10f%n", bestPrize(a, k));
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

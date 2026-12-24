import java.io.*;
import java.util.*;

public class Main {
    // Return how many stretches of at least m readings have max - min <= d.
    static long calmStretches(int[] a, int d, int m) {
        int n = a.length;
        int[] high = new int[n], low = new int[n];
        int hf = 0, hb = 0, lf = 0, lb = 0, left = 0;
        long total = 0;
        for (int right = 0; right < n; right++) {
            int x = a[right];
            while (hb > hf && a[high[hb - 1]] <= x) hb--;
            high[hb++] = right;
            while (lb > lf && a[low[lb - 1]] >= x) lb--;
            low[lb++] = right;
            while (a[high[hf]] - a[low[lf]] > d) {
                left++;
                if (high[hf] < left) hf++;
                if (low[lf] < left) lf++;
            }
            total += Math.max(0, right - left + 2 - m);  // viz: count
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(calmStretches(a, d, m));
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

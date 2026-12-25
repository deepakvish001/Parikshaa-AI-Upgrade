import java.io.*;
import java.util.*;

public class Main {
    // runs has one number per over. Return the number of good ways.
    static long countCuts(int[] runs) {
        int n = runs.length;
        int[] p = new int[n + 1];
        for (int k = 0; k < n; k++) p[k + 1] = p[k] + runs[k];
        long total = 0;
        int lo = 0, hi = 0;
        for (int i = 1; i < n - 1; i++) {
            lo = Math.max(lo, i + 1);
            while (lo < n && p[lo] < 2 * p[i]) lo++;
            hi = Math.max(hi, lo);
            while (hi < n && 2 * p[hi] <= p[n] + p[i]) hi++;
            total += hi - lo;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] runs = new int[n];
        for (int i = 0; i < n; i++) runs[i] = in.nextInt();
        System.out.println(countCuts(runs));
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

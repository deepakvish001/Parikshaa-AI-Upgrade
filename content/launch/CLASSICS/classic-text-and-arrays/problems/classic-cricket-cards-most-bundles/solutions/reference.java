import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of bundles.
    static int mostBundles(int[] runs, int n) {
        int[] low = new int[n + 1];
        low[n] = 1000000000;
        for (int i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], runs[i]);
        int high = 0, total = 0;
        for (int i = 0; i < n; i++) {
            high = Math.max(high, runs[i]);
            if (high <= low[i + 1]) total++;  // viz: cut
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] runs = new int[n];
        for (int i = 0; i < n; i++) runs[i] = in.nextInt();
        System.out.println(mostBundles(runs, n));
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

import java.io.*;
import java.util.*;

public class Main {
    // h[0..n-1] are the heights of the markers. Return the smallest total climb.
    static long minClimb(int n, int[] h) {
        long total = 0, best = 0;
        for (int i = 0; i + 1 < n; i++) total += Math.max(0, h[i + 1] - h[i]);
        for (int i = 0; i < n; i++) {
            long before = 0, after = 0;
            if (i > 0) before += Math.max(0, h[i] - h[i - 1]);
            if (i < n - 1) before += Math.max(0, h[i + 1] - h[i]);
            if (i > 0 && i < n - 1) after = Math.max(0, h[i + 1] - h[i - 1]);
            best = Math.max(best, before - after);  // viz: try
        }
        return total - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(minClimb(n, h));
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

import java.io.*;
import java.util.*;

public class Main {
    // x[i], y[i] is the point of village i. Return the smallest total cost.
    static long trackCost(int n, int[] x, int[] y) {
        int[] best = new int[n];
        boolean[] done = new boolean[n];
        Arrays.fill(best, 1000000000);
        best[0] = 0;
        long total = 0;
        for (int step = 0; step < n; step++) {
            int near = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (near < 0 || best[i] < best[near])) near = i;
            total += best[near];  // viz: add
            done[near] = true;
            for (int i = 0; i < n; i++)
                if (!done[i]) best[i] = Math.min(best[i], Math.max(Math.abs(x[i] - x[near]), Math.abs(y[i] - y[near])));
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(trackCost(n, x, y));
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

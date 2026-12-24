import java.io.*;
import java.util.*;

public class Main {
    // parent[i], length[i] for i = 2..n; jetty[i] for i = 1..n.
    static long longestRide(int n, int[] parent, int[] length, int[] jetty) {
        long[] down = new long[n + 1];
        for (int v = 1; v <= n; v++) down[v] = jetty[v] == 1 ? 0 : -1;
        long best = 0;
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            long reach = down[v] >= 0 ? down[v] + length[v] : -1;  // viz: join
            if (reach >= 0 && down[p] >= 0) best = Math.max(best, reach + down[p]);
            down[p] = Math.max(down[p], reach);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] jetty = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] length = new int[n + 1];
        for (int i = 1; i <= n; i++) jetty[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        System.out.println(longestRide(n, parent, length, jetty));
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

import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[][] children;
    static long[] reach;

    // Number of tanks that water poured into tank v reaches, going only downhill (to bigger numbers).
    static long reachOf(int v) {
        long r = 1;
        for (int c : children[v]) {
            long sub = reachOf(c);  // every tank needs its own reach, uphill or not
            if (c > v) {
                r += sub;  // viz: add
            }
        }
        reach[v] = r;  // viz: done
        return r;
    }

    static long[] waterReach(int[] parent) {
        int[] count = new int[n + 1];
        int root = 0;
        for (int v = 1; v <= n; v++) {
            if (parent[v] == 0) root = v;
            else count[parent[v]]++;
        }
        children = new int[n + 1][];
        for (int v = 0; v <= n; v++) children[v] = new int[count[v]];
        int[] fill = new int[n + 1];
        for (int v = 1; v <= n; v++) if (parent[v] != 0) children[parent[v]][fill[parent[v]]++] = v;
        reach = new long[n + 1];
        reachOf(root);
        long best = 0, total = 0;
        for (int v = 1; v <= n; v++) {
            best = Math.max(best, reach[v]);
            total += reach[v];
        }
        return new long[] {best, total};
    }

    public static void main(String[] args) throws Exception {
        // The recursion can be 10^5 calls deep. Many judges give Java a small default stack
        // (about 10^4 frames), so the work runs in a thread with a 128 MB stack (1 << 27 bytes).
        Thread worker = new Thread(null, () -> {
            try {
                In in = new In();
                n = in.nextInt();
                int[] parent = new int[n + 1];
                for (int v = 1; v <= n; v++) parent[v] = in.nextInt();
                long[] ans = waterReach(parent);
                System.out.println(ans[0] + " " + ans[1]);
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            }
        }, "main", 1 << 27);
        worker.start();
        worker.join();
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

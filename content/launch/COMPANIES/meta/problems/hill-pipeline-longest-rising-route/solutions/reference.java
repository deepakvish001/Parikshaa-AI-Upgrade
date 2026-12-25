import java.io.*;
import java.util.*;

public class Main {
    // Tanks are 1..n, root 1, a missing child is 0. Return the number of tanks.
    static int longestRoute(int n, long d, long[] height, int[] left, int[] right) {
        int[] up = new int[n + 1], down = new int[n + 1];
        int best = 1;
        for (int u = n; u >= 1; u--) {
            up[u] = 1;
            down[u] = 1;
            for (int child : new int[] {left[u], right[u]}) {
                if (child == 0) continue;
                long step = height[child] - height[u];
                if (step >= 1 && step <= d) up[u] = Math.max(up[u], up[child] + 1);
                else if (-step >= 1 && -step <= d) down[u] = Math.max(down[u], down[child] + 1);
            }
            best = Math.max(best, up[u] + down[u] - 1);  // viz: join
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] height = new long[n + 1];
        int[] left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            height[i] = in.nextLong();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(longestRoute(n, d, height, left, right));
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

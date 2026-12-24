import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and length[i] describe the lane above junction i, for i = 2..n
    static long shortestRide(int n, int[] parent, int[] length, int[] drops) {
        boolean[] need = new boolean[n + 1];
        long[] depth = new long[n + 1];
        for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + length[i];
        long far = 0, lanes = 0;
        for (int x : drops) {
            need[x] = true;
            far = Math.max(far, depth[x]);
        }
        for (int i = n; i >= 2; i--) {
            if (need[i]) {
                need[parent[i]] = true;
                lanes += length[i];  // viz: lane
            }
        }
        return 2 * lanes - far;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] parent = new int[n + 1], length = new int[n + 1], drops = new int[k];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            length[i] = in.nextInt();
        }
        for (int i = 0; i < k; i++) drops[i] = in.nextInt();
        System.out.println(shortestRide(n, parent, length, drops));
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

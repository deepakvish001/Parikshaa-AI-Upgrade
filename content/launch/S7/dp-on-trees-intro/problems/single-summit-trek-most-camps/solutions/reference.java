import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for i = 2..n, height[i] for i = 1..n.
    static int summitTrek(int n, int[] parent, int[] height) {
        int[] fall = new int[n + 1];
        int[] hill = new int[n + 1];
        int best = 1;
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            int down = height[v] < height[p] ? fall[v] + 1 : 0;
            int arm = height[v] > height[p] ? hill[v] + 1 : down;
            best = Math.max(best, Math.max(1 + down + hill[p], 1 + arm + fall[p]));  // viz: join
            fall[p] = Math.max(fall[p], down);
            hill[p] = Math.max(hill[p], arm);
        }
        for (int v = 1; v <= n; v++) best = Math.max(best, 1 + hill[v]);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] height = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) height[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(summitTrek(n, parent, height));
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

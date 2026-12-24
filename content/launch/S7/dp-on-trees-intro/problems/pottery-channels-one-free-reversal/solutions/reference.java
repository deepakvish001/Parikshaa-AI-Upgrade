import java.io.*;
import java.util.*;

public class Main {
    // parent[i], up[i], cost[i] for i = 2..n. Return {shed, amount}.
    static long[] clayShed(int n, int[] parent, int[] up, int[] cost) {
        int[] sub = new int[n + 1];
        int[] one = new int[n + 1];
        int[] two = new int[n + 1];
        int[] side = new int[n + 1];
        int[] path = new int[n + 1];
        long[] total = new long[n + 1];
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            int branch = Math.max(sub[v], up[v] == 1 ? cost[v] : 0);
            if (branch > one[p]) {
                two[p] = one[p];
                one[p] = branch;
            } else if (branch > two[p]) {
                two[p] = branch;
            }
            sub[p] = one[p];
            total[1] += up[v] == 1 ? cost[v] : 0;
        }
        int best = 1;
        long pay = total[1] - sub[1];
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            total[v] = total[p] + (up[v] == 1 ? -cost[v] : cost[v]);
            int branch = Math.max(sub[v], up[v] == 1 ? cost[v] : 0);
            side[v] = Math.max(side[p], branch == one[p] ? two[p] : one[p]);
            path[v] = Math.max(path[p], up[v] == 1 ? 0 : cost[v]);
            long now = total[v] - Math.max(side[v], Math.max(path[v], sub[v]));  // viz: move
            if (now < pay) {
                pay = now;
                best = v;
            }
        }
        return new long[] {best, pay};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] up = new int[n + 1];
        int[] cost = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        for (int i = 2; i <= n; i++) cost[i] = in.nextInt();
        long[] answer = clayShed(n, parent, up, cost);
        System.out.println(answer[0] + " " + answer[1]);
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

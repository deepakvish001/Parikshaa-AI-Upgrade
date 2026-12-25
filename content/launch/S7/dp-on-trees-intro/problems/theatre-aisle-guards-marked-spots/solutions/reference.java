import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for i = 2..n; cost[i], need[i] for i = 1..n.
    static long guardCost(int n, int[] parent, int[] cost, int[] need) {
        long far = 1000000000000000L;
        long[] here = new long[n + 1];
        long[] below = new long[n + 1];
        long[] none = new long[n + 1];
        for (int v = 1; v <= n; v++) {
            here[v] = cost[v];
            below[v] = far;
        }
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            long relies = need[v] == 1 ? far : none[v];
            here[p] += Math.min(here[v], Math.min(below[v], none[v]));
            below[p] = Math.min(below[p] + Math.min(here[v], Math.min(below[v], relies)), none[p] + here[v]);  // viz: merge
            none[p] = Math.min(far, none[p] + Math.min(below[v], relies));  // stays at far: many children would overflow
        }
        long best = Math.min(here[1], below[1]);
        return need[1] == 1 ? best : Math.min(best, none[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cost = new int[n + 1];
        int[] need = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        for (int i = 1; i <= n; i++) need[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(guardCost(n, parent, cost, need));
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

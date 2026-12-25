import java.io.*;
import java.util.*;

public class Main {
    // parent[i - 2] is the parent of junction i
    static long minGuardCost(int n, int K, int[] cost, int[] parent) {
        long[] base = new long[n + 1];
        List<List<Long>> savings = new ArrayList<>();
        for (int v = 0; v <= n; v++) savings.add(new ArrayList<>());
        for (int v = n; v >= 1; v--) {
            List<Long> s = savings.get(v);
            s.sort(Collections.reverseOrder());
            long withGuard = base[v] + cost[v - 1], held = withGuard, open = withGuard;
            for (int k = 0; k < s.size() && k < K; k++) {
                open -= s.get(k);
                if (k + 1 < K) held -= s.get(k);
            }
            long best = Math.min(base[v], open);  // viz: node
            if (v == 1) return best;
            int p = parent[v - 2];
            base[p] += held;
            if (held > best) savings.get(p).add(held - best);
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt();
        int[] cost = new int[n], parent = new int[n - 1];
        for (int i = 0; i < n; i++) cost[i] = in.nextInt();
        for (int i = 0; i + 1 < n; i++) parent[i] = in.nextInt();
        System.out.println(minGuardCost(n, K, cost, parent));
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

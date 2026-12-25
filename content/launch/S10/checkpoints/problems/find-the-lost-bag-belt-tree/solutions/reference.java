import java.io.*;
import java.util.*;

public class Main {
    // Junctions are 1..n; index 0 of every array is unused, parent[1] and len[1] are 0.
    static long leastTotal(int n, int[] weight, int[] check, int[] parent, int[] len) {
        List<List<Integer>> kids = new ArrayList<>();
        for (int i = 0; i <= n; i++) kids.add(new ArrayList<>());
        long[] mass = new long[n + 1], spent = new long[n + 1], cost = new long[n + 1];
        for (int v = n; v >= 1; v--) {
            long now = check[v], total = (long) weight[v] * check[v], heavy = weight[v];
            kids.get(v).sort((x, y) -> Long.compare((spent[x] + 2 * len[x]) * mass[y], (spent[y] + 2 * len[y]) * mass[x]));
            for (int c : kids.get(v)) {
                total += mass[c] * (now + len[c]) + cost[c];  // viz: child
                now += 2 * len[c] + spent[c];
                heavy += mass[c];
            }
            mass[v] = heavy;
            spent[v] = now;
            cost[v] = total;
            if (v > 1) kids.get(parent[v]).add(v);  // viz: up
        }
        return cost[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] weight = new int[n + 1], check = new int[n + 1], parent = new int[n + 1], len = new int[n + 1];
        for (int i = 1; i <= n; i++) weight[i] = in.nextInt();
        for (int i = 1; i <= n; i++) check[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) len[i] = in.nextInt();
        System.out.println(leastTotal(n, weight, check, parent, len));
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

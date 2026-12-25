import java.io.*;
import java.util.*;

public class Main {
    // up[i], w[i] for i = 2..n and gas[i] for i = 1..n. Return the least cost.
    static long leastSealing(int n, int[] up, long[] w, int[] gas) {
        List<Map<Integer, Long>> bag = new ArrayList<>();
        for (int i = 0; i <= n; i++) bag.add(new HashMap<>());
        long[] off = new long[n + 1], top = new long[n + 1];
        long total = 0;
        for (int v = n; v >= 1; v--) {
            long pull = top[v];
            if (gas[v] != 0) {
                pull = Math.max(0, bag.get(v).getOrDefault(gas[v], 0L) + off[v]);
                bag.set(v, new HashMap<>());
                bag.get(v).put(gas[v], w[v]);
                off[v] = 0;
                top[v] = w[v];
            } else if (top[v] > w[v]) {
                off[v] -= top[v] - w[v];
                top[v] = w[v];
            }
            total -= pull;  // viz: take
            if (v == 1) break;
            int p = up[v];
            total += top[v];
            int from = v;
            if (bag.get(v).size() > bag.get(p).size()) {
                Collections.swap(bag, v, p);
                long t = off[v];
                off[v] = off[p];
                off[p] = t;
                t = top[v];
                top[v] = top[p];
                top[p] = t;
            }
            Map<Integer, Long> table = bag.get(p);
            for (Map.Entry<Integer, Long> x : bag.get(from).entrySet()) {
                long extra = x.getValue() + off[v];
                if (extra <= 0) continue;
                long now = Math.max(0, table.getOrDefault(x.getKey(), -off[p]) + off[p]) + extra;
                table.put(x.getKey(), now - off[p]);
                top[p] = Math.max(top[p], now);
            }
            bag.set(v, null);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] gas = new int[n + 1], up = new int[n + 1];
        long[] w = new long[n + 1];
        for (int i = 1; i <= n; i++) gas[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            up[i] = in.nextInt();
            w[i] = in.nextLong();
        }
        System.out.println(leastSealing(n, up, w, gas));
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

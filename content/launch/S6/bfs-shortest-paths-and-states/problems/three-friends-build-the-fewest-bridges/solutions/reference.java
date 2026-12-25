import java.io.*;
import java.util.*;

public class Main {
    // link i joins a[i] and b[i] with w[i] new bridges. Return the fewest new bridges, or -1.
    static int fewestBridges(int n, int[] a, int[] b, int[] w, int x, int y, int z) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        int big = 1000000000;
        int[] total = new int[n + 1];
        for (int who : new int[] {x, y, z}) {
            int[] cost = new int[n + 1];
            Arrays.fill(cost, big);
            cost[who] = 0;
            ArrayDeque<Integer> queue = new ArrayDeque<>();
            queue.add(who);
            while (!queue.isEmpty()) {
                int u = queue.pollFirst();
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int v = to[e], step = w[e / 2];
                    if (cost[u] + step < cost[v]) {
                        cost[v] = cost[u] + step;
                        if (step > 0) queue.addLast(v);
                        else queue.addFirst(v);
                    }
                }
            }
            for (int u = 1; u <= n; u++) {
                total[u] = Math.min(big, total[u] + cost[u]);  // viz: add
            }
        }
        int best = big;
        for (int u = 1; u <= n; u++) best = Math.min(best, total[u]);
        return best < big ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), x = in.nextInt(), y = in.nextInt(), z = in.nextInt();
        int[] a = new int[m], b = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(fewestBridges(n, a, b, w, x, y, z));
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

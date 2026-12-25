import java.io.*;
import java.util.*;

public class Main {
    static int deepest(int[] order, int lo, int hi, long[] in, long weight) {
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (2 * in[order[mid]] > weight) lo = mid;
            else hi = mid - 1;
        }
        return order[lo];
    }

    // arrays are indexed 1..n (parent and length from 2). Return the smallest cost.
    static long cheapestTwo(int n, int[] w, int[] parent, int[] length) {
        long[] in = new long[n + 1], down = new long[n + 1], dist = new long[n + 1], everyone = new long[n + 1];
        int[] heavy = new int[n + 1], second = new int[n + 1], head = new int[n + 1], nxt = new int[n + 1];
        for (int v = 1; v <= n; v++) in[v] = w[v];
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            in[p] += in[v];
            down[p] += down[v] + in[v] * length[v];
            nxt[v] = head[p];
            head[p] = v;
            if (heavy[p] == 0 || in[v] > in[heavy[p]]) {
                second[p] = heavy[p];
                heavy[p] = v;
            } else if (second[p] == 0 || in[v] > in[second[p]]) {
                second[p] = v;
            }
        }
        long total = in[1];
        everyone[1] = down[1];
        for (int v = 2; v <= n; v++) {
            dist[v] = dist[parent[v]] + length[v];
            everyone[v] = everyone[parent[v]] + (total - 2 * in[v]) * length[v];
        }
        int[] order = new int[n], level = new int[n + 1], stack = new int[n + 1], pos = new int[n + 1], finish = new int[n + 1];
        int top = 0, count = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            order[count++] = v;
            for (int c = head[v]; c != 0; c = nxt[c]) {
                level[c] = level[v] + 1;
                if (c != heavy[v]) stack[top++] = c;
            }
            if (heavy[v] != 0) stack[top++] = heavy[v];
        }
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            pos[v] = i;
            finish[v] = heavy[v] != 0 ? finish[heavy[v]] : i + 1;
        }
        int[] path = new int[n + 1];
        long best = Long.MAX_VALUE;
        for (int v : order) {
            int depth = level[v];
            path[depth] = v;
            if (v == 1) continue;
            long mine = in[v], rest = total - mine;
            int low = deepest(order, pos[v], finish[v] - 1, in, mine);
            long cost = everyone[low] - (everyone[v] - down[v]) - rest * (dist[low] - dist[v]);  // viz: below
            int lo = 0, hi = depth - 1;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if (2 * in[path[mid]] > total + mine) lo = mid;
                else hi = mid - 1;
            }
            int a = path[lo];
            int c = heavy[a] == path[lo + 1] ? second[a] : heavy[a];
            int high = a;
            if (c != 0 && 2 * in[c] > rest) high = deepest(order, pos[c], finish[c] - 1, in, rest);
            cost += everyone[high] - down[v] - mine * (dist[v] + dist[high] - 2 * dist[a]);
            if (cost < best) best = cost;  // viz: better
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n + 1], parent = new int[n + 1], length = new int[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            length[i] = in.nextInt();
        }
        System.out.println(cheapestTwo(n, w, parent, length));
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

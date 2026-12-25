import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to;

    static int[] spread(int[] sources, int count, int[] order, int[] parent) {
        int[] dist = new int[head.length];
        java.util.Arrays.fill(dist, -1);
        int size = 0;
        for (int i = 0; i < count; i++) {
            dist[sources[i]] = 0;
            order[size++] = sources[i];
        }
        for (int at = 0; at < size; at++) {
            int v = order[at];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int w = to[e];
                if (dist[w] < 0) {
                    dist[w] = dist[v] + 1;
                    parent[w] = v;
                    order[size++] = w;
                }
            }
        }
        return dist;
    }

    static int[] bfs(int v) {
        return spread(new int[] {v}, 1, new int[head.length], new int[head.length]);
    }

    static int farthest(int[] waiting, int[] value, int skip) {
        int best = waiting[0] != skip ? waiting[0] : waiting[waiting.length - 1];
        for (int b : waiting)
            if (b != skip && value[b] > value[best]) best = b;
        return best;
    }

    // Corridor i joins u[i] and v[i]. Return n answers, for the desk at 1, 2, ..., n.
    static int[] leastWalk(int n, int[] u, int[] v, int[] waiting) {
        head = new int[n + 1];
        next = new int[2 * n];
        to = new int[2 * n];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < n - 1; i++) {
            to[2 * i] = v[i];
            next[2 * i] = head[u[i]];
            head[u[i]] = 2 * i;
            to[2 * i + 1] = u[i];
            next[2 * i + 1] = head[v[i]];
            head[v[i]] = 2 * i + 1;
        }
        int[] order = new int[n + 1], parent = new int[n + 1];
        int first = farthest(waiting, bfs(waiting[0]), 0);
        int[] fromFirst = spread(new int[] {first}, 1, order, parent);
        int second = farthest(waiting, fromFirst, 0);
        boolean[] needed = new boolean[n + 1];
        for (int w : waiting) needed[w] = true;
        for (int i = n - 1; i > 0; i--)
            if (needed[order[i]]) needed[parent[order[i]]] = true;
        int[] core = new int[n];
        int size = 0;
        for (int x = 1; x <= n; x++)
            if (needed[x]) core[size++] = x;
        int[] nearCore = spread(core, size, new int[n + 1], new int[n + 1]);
        int[] join = new int[n + 1], value = new int[n + 1];
        int[][] ends = {fromFirst, bfs(second)};
        int[] reach = bfs(waiting[0]);
        for (int[] fromEnd : ends) {
            for (int x = 1; x <= n; x++) value[x] = reach[x] + fromEnd[x];
            int one = farthest(waiting, value, 0);
            int[] fromOne = bfs(one);
            for (int x = 1; x <= n; x++) value[x] = fromOne[x] + fromEnd[x];
            int two = waiting.length > 1 ? farthest(waiting, value, one) : one;
            int[] fromTwo = bfs(two);
            for (int s = 1; s <= n; s++) {
                int other = Math.max(fromOne[s] + fromEnd[one], fromTwo[s] + fromEnd[two]);
                join[s] = Math.max(join[s], (fromEnd[s] + other) / 2);
            }
        }
        int[] out = new int[n];
        for (int s = 1; s <= n; s++) {
            int corridors = size - 1 + nearCore[s];
            out[s - 1] = 2 * corridors - join[s];  // viz: desk
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], waiting = new int[k];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int i = 0; i < k; i++) waiting[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int a : leastWalk(n, u, v, waiting)) sb.append(a).append(' ');
        System.out.println(sb.toString().trim());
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

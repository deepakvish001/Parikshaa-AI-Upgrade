import java.io.*;
import java.util.*;

public class Main {
    // road i joins u[i] and v[i]. Return {smallest risk, number of pairs}.
    static long[] bestRoad(int n, int[] u, int[] v) {
        int m = u.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = v[i];
            nxt[2 * i] = head[u[i]];
            head[u[i]] = 2 * i;
            to[2 * i + 1] = u[i];
            nxt[2 * i + 1] = head[v[i]];
            head[v[i]] = 2 * i + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], size = new int[n + 1];
        int[] parent = new int[n + 1], used = new int[n + 1], order = new int[n], st = new int[n + 1];
        int[] it = head.clone();
        Arrays.fill(size, 1);
        Arrays.fill(used, -1);
        int found = 1, top = 1;
        order[0] = 1;
        st[0] = 1;
        tin[1] = low[1] = 1;
        while (top > 0) {
            int a = st[top - 1];
            int e = it[a];
            if (e >= 0) {
                it[a] = nxt[e];
                if (e / 2 == used[a]) continue;
                int b = to[e];
                if (tin[b] != 0) {
                    low[a] = Math.min(low[a], tin[b]);
                } else {
                    order[found++] = b;
                    tin[b] = low[b] = found;
                    parent[b] = a;
                    used[b] = e / 2;
                    st[top++] = b;
                }
            } else {
                top--;
                int p = parent[a];
                if (p != 0) {
                    size[p] += size[a];
                    low[p] = Math.min(low[p], low[a]);
                }
            }
        }
        long[] down = new long[n + 1], ends = new long[n + 1];
        Arrays.fill(ends, 1);
        long total = 0, best = -1, ways = 0;
        for (int i = n - 1; i > 0; i--) {
            int a = order[i], p = parent[a];
            long weight = low[a] > tin[p] ? (long) size[a] * (n - size[a]) : 0;
            total += weight;
            long length = down[a] + weight;
            long through = down[p] + length;
            if (through > best) {
                best = through;
                ways = ends[p] * ends[a];
            } else if (through == best) {
                ways += ends[p] * ends[a];
            }
            if (length > down[p]) {
                down[p] = length; ends[p] = ends[a];  // viz: merge
            } else if (length == down[p]) {
                ends[p] += ends[a];  // viz: tie
            }
        }
        return new long[] {total - best, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        long[] answer = bestRoad(n, u, v);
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

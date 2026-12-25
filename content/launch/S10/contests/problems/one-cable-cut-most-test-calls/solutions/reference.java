import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, depth, jump;

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) {
            int t = a;
            a = b;
            b = t;
        }
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : parent[a];
        while (a != b) {
            if (jump[a] != jump[b]) {
                a = jump[a];
                b = jump[b];
            } else {
                a = parent[a];
                b = parent[b];
            }
        }
        return a;
    }

    // cables[e] is cable e + 1; calls are pairs of towers. Return {cable, lost}.
    static int[] weakestCable(int n, int[][] cables, int[][] calls) {
        int m = cables.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int e = 0; e < 2 * m; e++) {
            int u = cables[e / 2][e % 2];
            to[e] = cables[e / 2][1 - e % 2];
            next[e] = head[u];
            head[u] = e;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], via = new int[n + 1], order = new int[n], stack = new int[n + 1];
        parent = new int[n + 1];
        depth = new int[n + 1];
        jump = new int[n + 1];
        jump[1] = 1;
        via[1] = -1;
        int clock = 1, top = 1, found = 1;
        tin[1] = low[1] = 1;
        stack[0] = order[0] = 1;
        while (top > 0) {
            int u = stack[top - 1];
            int slot = head[u];
            if (slot >= 0) {
                head[u] = next[slot];
                int v = to[slot], e = slot / 2;
                if (e == via[u]) continue;
                if (tin[v] > 0) {
                    low[u] = Math.min(low[u], tin[v]);
                    continue;
                }
                tin[v] = low[v] = ++clock;
                parent[v] = u;
                via[v] = e;
                depth[v] = depth[u] + 1;
                int j = jump[u];
                jump[v] = depth[u] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : u;
                order[found++] = v;
                stack[top++] = v;
            } else {
                top--;
                if (top > 0) low[stack[top - 1]] = Math.min(low[stack[top - 1]], low[u]);
            }
        }
        int[] inside = new int[n + 1];
        for (int[] call : calls) {
            inside[call[0]]++;
            inside[call[1]]++;
            inside[meet(call[0], call[1])] -= 2;
        }
        int best = 0, lost = 0;
        for (int i = n - 1; i > 0; i--) {
            int v = order[i];
            inside[parent[v]] += inside[v];
            if (low[v] > tin[parent[v]]) {  // viz: bridge
                int e = via[v] + 1, count = inside[v];
                if (count > lost || (count == lost && count > 0 && e < best)) {
                    best = e;
                    lost = count;
                }
            }
        }
        return new int[] {best, lost};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] cables = new int[m][2], calls = new int[k][2];
        for (int[] c : cables) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        for (int[] c : calls) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        int[] answer = weakestCable(n, cables, calls);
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

import java.io.*;
import java.util.*;

public class Main {
    static String[] vetChoices(int n, int[] u, int[] v) {
        int m = u.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        int[] tin = new int[n + 1], low = new int[n + 1], verts = new int[n + 1], edges = new int[n + 1];
        int[] came = new int[n + 1], rootOf = new int[n + 1], stack = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        java.util.Arrays.fill(came, -1);
        java.util.Arrays.fill(verts, 1);
        for (int i = 0; i < m; i++) {
            int[] ends = {u[i], v[i]};
            for (int k = 0; k < 2; k++) {
                int e = 2 * i + k;
                to[e] = ends[1 - k];
                nxt[e] = head[ends[k]];
                head[ends[k]] = e;
                edges[ends[k]]++;
            }
        }
        int clock = 0;
        for (int root = 1; root <= n; root++) {
            if (tin[root] != 0) continue;
            tin[root] = low[root] = ++clock;
            rootOf[root] = root;
            int top = 0;
            stack[top++] = root;
            while (top > 0) {
                int x = stack[top - 1];
                int e = head[x];
                if (e >= 0) {
                    head[x] = nxt[e];
                    int y = to[e];
                    if ((e ^ 1) == came[x]) continue;
                    if (tin[y] != 0) {
                        low[x] = Math.min(low[x], tin[y]);
                    } else {
                        tin[y] = low[y] = ++clock;
                        came[y] = e;
                        rootOf[y] = root;
                        stack[top++] = y;
                    }
                    continue;
                }
                top--;
                if (top > 0) {
                    int p = stack[top - 1];
                    low[p] = Math.min(low[p], low[x]);
                    verts[p] += verts[x];
                    edges[p] += edges[x];
                }
            }
        }
        String[] ans = new String[m];
        for (int i = 0; i < m; i++) {
            int a = u[i], b = v[i];
            int first = 1, second = 1;
            int root = rootOf[a];
            int totalV = verts[root], totalE = edges[root] / 2;
            int child = 0;
            if (came[b] >= 0 && came[b] / 2 == i) child = b;
            else if (came[a] >= 0 && came[a] / 2 == i) child = a;
            if (child != 0 && totalE >= totalV) {
                int parent = a + b - child;
                if (low[child] > tin[parent]) {
                    int insideV = verts[child];
                    int insideE = (edges[child] - 1) / 2;
                    int giveParent = insideE < insideV ? 0 : 1;
                    int giveChild = totalE - insideE - 1 < totalV - insideV ? 0 : 1;
                    first = child == a ? giveChild : giveParent;
                    second = child == a ? giveParent : giveChild;
                }
            }
            ans[i] = "" + first + second;  // viz: animal
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(String.join("\n", vetChoices(n, u, v)));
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

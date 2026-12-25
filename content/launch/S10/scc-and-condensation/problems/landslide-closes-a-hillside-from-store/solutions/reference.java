import java.io.*;
import java.util.*;

public class Main {
    static int[] par, jump, depth;

    // lowest common ancestor in the growing tree
    static int meet(int x, int y) {
        if (depth[x] < depth[y]) {
            int t = x;
            x = y;
            y = t;
        }
        while (depth[x] > depth[y]) x = depth[jump[x]] >= depth[y] ? jump[x] : par[x];
        while (x != y) {
            if (jump[x] != jump[y]) {
                x = jump[x];
                y = jump[y];
            } else {
                x = par[x];
                y = par[y];
            }
        }
        return x;
    }

    // edges[i] = {u, v}: a one-way track u to v. Return n numbers for villages 1..n.
    static int[] cutOff(int n, int[][] edges) {
        int[] head = new int[n + 1], next = new int[edges.length];
        Arrays.fill(head, -1);
        for (int i = 0; i < edges.length; i++) {
            next[i] = head[edges[i][0]];
            head[edges[i][0]] = i;
        }
        int[] index = new int[n + 1], low = new int[n + 1], comp = new int[n + 1], stack = new int[n + 1], todo = new int[n + 1];
        int[] size = new int[n];
        Arrays.fill(comp, -1);
        int timer = 0, top = 0, held = 0, total = 0;
        todo[top++] = 1;
        while (top > 0) {
            int u = todo[top - 1];
            if (index[u] == 0) {
                index[u] = low[u] = ++timer;
                stack[held++] = u;
            }
            if (head[u] >= 0) {
                int v = edges[head[u]][1];
                head[u] = next[head[u]];
                if (index[v] == 0) todo[top++] = v;
                else if (comp[v] < 0) low[u] = Math.min(low[u], index[v]);
                continue;
            }
            top--;
            if (low[u] == index[u]) {
                int x;
                do {
                    x = stack[--held];
                    comp[x] = total;
                    size[total]++;
                } while (x != u);
                total++;
            }
            if (top > 0) low[todo[top - 1]] = Math.min(low[todo[top - 1]], low[u]);
        }

        int[] first = new int[total], link = new int[edges.length], from = new int[edges.length];
        Arrays.fill(first, -1);
        int arcs = 0;
        for (int[] e : edges) {
            int a = comp[e[0]], b = comp[e[1]];
            if (a >= 0 && a != b) {
                from[arcs] = a;
                link[arcs] = first[b];
                first[b] = arcs++;
            }
        }
        par = new int[total];
        jump = new int[total];
        depth = new int[total];
        int[] value = new int[total];
        int root = total - 1;
        par[root] = jump[root] = root;
        value[root] = size[root];
        for (int c = root - 1; c >= 0; c--) {
            int p = from[first[c]];
            for (int i = first[c]; i >= 0; i = link[i]) p = meet(p, from[i]);  // viz: meet
            par[c] = p;
            depth[c] = depth[p] + 1;
            int a = jump[p];
            jump[c] = depth[p] - depth[a] == depth[a] - depth[jump[a]] ? jump[a] : p;
            value[c] = value[p] + size[c];  // viz: place
        }
        int[] answer = new int[n];
        for (int x = 1; x <= n; x++)
            if (comp[x] >= 0) answer[x - 1] = value[comp[x]];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int x : cutOff(n, edges)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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

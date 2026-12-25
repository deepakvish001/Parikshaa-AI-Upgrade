import java.io.*;
import java.util.*;

public class Main {
    // track i joins x[i] and y[i]
    static long flexiblePairs(int n, int m, int[] x, int[] y) {
        int[] head = new int[n + 1], next = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[2 * i] = head[x[i]];
            head[x[i]] = 2 * i;
            next[2 * i + 1] = head[y[i]];
            head[y[i]] = 2 * i + 1;
        }
        int[] seen = new int[n + 1], low = new int[n + 1], depth = new int[n + 1], parent = new int[n + 1];
        int[] came = new int[n + 1], top = new int[n + 1], order = new int[n], stack = new int[n + 1];
        boolean[] turns = new boolean[n + 1], odd = new boolean[n + 1];
        int count = 0;
        for (int root = 1; root <= n; root++) {
            if (seen[root] != 0) continue;
            order[count++] = root;
            seen[root] = low[root] = count;
            top[root] = root;
            came[root] = -1;
            int size = 0;
            stack[size++] = root;
            while (size > 0) {
                int v = stack[size - 1], e = head[v];
                if (e < 0) {
                    size--;
                    low[parent[v]] = Math.min(low[parent[v]], low[v]);
                    continue;
                }
                head[v] = next[e];
                int i = e / 2, w = e % 2 == 0 ? y[i] : x[i];
                if (i == came[v]) continue;
                if (seen[w] == 0) {
                    order[count++] = w;
                    seen[w] = low[w] = count;
                    parent[w] = v;
                    came[w] = i;
                    top[w] = root;
                    depth[w] = depth[v] + 1;
                    stack[size++] = w;
                } else {
                    low[v] = Math.min(low[v], seen[w]);
                    if ((depth[v] - depth[w]) % 2 == 0) turns[v] = true;
                }
            }
        }
        int[] part = new int[n + 1], group = new int[n + 1];
        long[] allSize = new long[n + 1], evenSize = new long[n + 1];
        for (int v : order) {
            part[v] = low[v] == seen[v] ? v : part[parent[v]];
            if (turns[v]) odd[part[v]] = true;
        }
        for (int v : order) {
            allSize[top[v]]++;
            if (odd[part[v]]) continue;
            int p = parent[v];
            group[v] = p != 0 && !odd[part[p]] ? group[p] : v;
            evenSize[group[v]]++;  // viz: oasis
        }
        long answer = 0;
        for (int v = 1; v <= n; v++) answer += allSize[v] * (allSize[v] - 1) / 2 - evenSize[v] * (evenSize[v] - 1) / 2;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] x = new int[m], y = new int[m];
        for (int i = 0; i < m; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(flexiblePairs(n, m, x, y));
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

import java.io.*;
import java.util.*;

public class Main {
    // parent[v] is the upper village of v (v = 2..n). Query i is (from[i], to[i]).
    static int[] nextVillages(int n, int[] parent, int[] from, int[] to) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] order = new int[n], stack = new int[n], tin = new int[n + 1], size = new int[n + 1];
        int top = 0, len = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            tin[v] = len;
            order[len++] = v;
            for (int c = head[v]; c != 0; c = next[c]) stack[top++] = c;
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        int[] start = new int[n + 2], count = new int[n + 1], down = new int[n];
        for (int v = 2; v <= n; v++) start[parent[v] + 1]++;
        for (int v = 1; v <= n; v++) start[v + 1] += start[v];
        for (int i = 1; i < n; i++) {
            int p = parent[order[i]];
            down[start[p] + count[p]++] = order[i];
        }
        int[] answers = new int[from.length];
        for (int i = 0; i < from.length; i++) {
            int u = from[i], t = to[i];
            if (u == t) {
                answers[i] = u;
            } else if (!(tin[u] < tin[t] && tin[t] < tin[u] + size[u])) {
                answers[i] = parent[u];  // viz: up
            } else {
                int low = start[u], high = start[u + 1] - 1;
                while (low < high) {
                    int mid = (low + high + 1) / 2;
                    if (tin[down[mid]] <= tin[t]) low = mid;
                    else high = mid - 1;
                }
                answers[i] = down[low];  // viz: down
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        int[] from = new int[q], to = new int[q];
        for (int i = 0; i < q; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : nextVillages(n, parent, from, to)) out.append(a).append('\n');
        System.out.print(out);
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

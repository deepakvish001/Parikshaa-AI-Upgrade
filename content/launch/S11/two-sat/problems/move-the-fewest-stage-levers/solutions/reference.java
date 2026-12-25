import java.io.*;
import java.util.*;

public class Main {
    // now: string of 0 and 1. rules[i] = {u, v}, at least one true. Return the levers to move.
    static int[] smallestChange(int n, String now, int[][] rules) {
        int m = rules.length, edges = 0, pairs = 0;
        int[] head = new int[n], next = new int[m], to = new int[m];
        int[][] both = new int[m][];
        java.util.Arrays.fill(head, -1);
        for (int[] r : rules) {
            int a = Math.abs(r[0]) - 1, b = Math.abs(r[1]) - 1;
            boolean first = (r[0] > 0) == (now.charAt(a) == '1');
            boolean second = (r[1] > 0) == (now.charAt(b) == '1');  // viz: rule
            if (first && second) {
                both[pairs++] = new int[] {a, b};
            } else {
                int from = first ? a : b;
                to[edges] = first ? b : a;
                next[edges] = head[from];
                head[from] = edges++;
            }
        }
        int[] index = new int[n], low = new int[n], group = new int[n], st = new int[n], path = new int[n], edge = head.clone();
        int[] size = new int[n], least = new int[n];
        java.util.Arrays.fill(group, -1);
        int clock = 0, top = 0, depth = 0, groups = 0;
        for (int root = 0; root < n; root++) {
            if (index[root] != 0) continue;
            path[depth++] = root;
            while (depth > 0) {
                int x = path[depth - 1];
                if (index[x] == 0) {
                    index[x] = low[x] = ++clock;
                    st[top++] = x;
                }
                if (edge[x] >= 0) {
                    int y = to[edge[x]];
                    edge[x] = next[edge[x]];
                    if (index[y] == 0) path[depth++] = y;
                    else if (group[y] < 0) low[x] = Math.min(low[x], index[y]);
                    continue;
                }
                depth--;
                if (depth > 0) low[path[depth - 1]] = Math.min(low[path[depth - 1]], low[x]);
                if (low[x] == index[x]) {
                    int y;
                    least[groups] = n;
                    do {
                        y = st[--top];
                        group[y] = groups;
                        size[groups]++;
                        least[groups] = Math.min(least[groups], y);
                    } while (y != x);
                    groups++;
                }
            }
        }
        boolean[] spoiled = new boolean[groups];
        for (int x = 0; x < n; x++)
            for (int e = head[x]; e >= 0; e = next[e])
                if (group[x] != group[to[e]]) spoiled[group[x]] = true;
        for (int i = 0; i < pairs; i++)
            if (group[both[i][0]] == group[both[i][1]]) spoiled[group[both[i][0]]] = true;
        int best = -1;
        for (int g = 0; g < groups; g++)
            if (!spoiled[g] && (best < 0 || size[g] < size[best] || (size[g] == size[best] && least[g] < least[best]))) best = g;
        if (best < 0) return new int[0];
        int[] out = new int[size[best]];
        int used = 0;
        for (int x = 0; x < n; x++)
            if (group[x] == best) out[used++] = x + 1;
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String now = in.next();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) { rules[i][0] = in.nextInt(); rules[i][1] = in.nextInt(); }
        int[] levers = smallestChange(n, now, rules);
        System.out.println(levers.length);
        StringBuilder out = new StringBuilder();
        for (int x : levers) out.append(out.length() > 0 ? " " : "").append(x);
        if (levers.length > 0) System.out.println(out);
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

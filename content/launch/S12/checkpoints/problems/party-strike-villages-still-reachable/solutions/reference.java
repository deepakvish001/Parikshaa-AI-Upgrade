import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, merged, start, us, vs;
    static int top;
    static long pairs;
    static long[] answer;

    static int root(int x) {
        while (parent[x] != x) x = parent[x];
        return x;
    }

    static void add(int first, int last) {
        for (int i = start[first]; i < start[last + 1]; i++) {
            int u = root(us[i]), v = root(vs[i]);
            if (u == v) continue;
            if (size[u] < size[v]) { int t = u; u = v; v = t; }
            pairs += (long) size[u] * size[v];
            parent[v] = u;
            size[u] += size[v];
            merged[top++] = v;  // viz: join
        }
    }

    static void undo(int mark) {
        while (top > mark) {
            int v = merged[--top];
            int u = parent[v];
            size[u] -= size[v];
            pairs -= (long) size[u] * size[v];
            parent[v] = v;
        }
    }

    static void solve(int lo, int hi) {
        if (lo == hi) {
            answer[lo] = pairs;  // viz: answer
            return;
        }
        int mid = (lo + hi) / 2;
        int mark = top;
        add(mid + 1, hi);
        solve(lo, mid);
        undo(mark);
        add(lo, mid);
        solve(mid + 1, hi);
        undo(mark);
    }

    // roads holds {u, v, g}. Return the k counts.
    static long[] openPairs(int n, int k, int[][] roads) {
        int m = roads.length;
        start = new int[k + 2];
        us = new int[m];
        vs = new int[m];
        for (int[] r : roads) start[r[2] + 1]++;
        for (int g = 1; g <= k + 1; g++) start[g] += start[g - 1];
        int[] at = start.clone();
        for (int[] r : roads) {
            us[at[r[2]]] = r[0];
            vs[at[r[2]]++] = r[1];
        }
        parent = new int[n + 1];
        size = new int[n + 1];
        merged = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        top = 0;
        pairs = 0;
        answer = new long[k + 1];
        solve(1, k);
        return Arrays.copyOfRange(answer, 1, k + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
            roads[i][2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : openPairs(n, k, roads)) out.append(x).append('\n');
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

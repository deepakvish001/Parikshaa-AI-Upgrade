import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, depth, head, tin;
    
    static int lca(int a, int b) {
        while (head[a] != head[b]) {
            if (depth[head[a]] < depth[head[b]]) b = parent[head[b]];
            else a = parent[head[a]];
        }
        return depth[a] < depth[b] ? a : b;
    }
    // up[i] is p_i for i = 2..n; groups holds the halls of each shift. Return {total, halls} per shift.
    static long[][] meetingHalls(int n, int[] up, int[][] groups) {
        parent = up;
        depth = new int[n + 1];
        head = new int[n + 1];
        tin = new int[n + 1];
        int[] sz = new int[n + 1], heavy = new int[n + 1], nextFree = new int[n + 1], below = new int[n + 1];
        int[] byTin = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            sz[i] = 1;
            head[i] = 1;
        }
        for (int i = n; i >= 2; i--) {
            int p = parent[i];
            sz[p] += sz[i];
            if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
        }
        nextFree[1] = 1;
        byTin[0] = 1;
        for (int i = 2; i <= n; i++) {
            int p = parent[i];
            depth[i] = depth[p] + 1;
            head[i] = heavy[p] == i ? head[p] : i;
            tin[i] = nextFree[p];
            nextFree[p] += sz[i];
            nextFree[i] = tin[i] + 1;
            byTin[tin[i]] = i;
        }
        long[][] answers = new long[groups.length][2];
        for (int g = 0; g < groups.length; g++) {
            int k = groups[g].length;
            int[] mine = new int[k];
            for (int i = 0; i < k; i++) mine[i] = tin[groups[g][i]];
            Arrays.sort(mine);
            int[] keep = Arrays.copyOf(mine, 2 * k - 1);
            for (int i = 0; i < k; i++) below[byTin[mine[i]]] = 1;
            for (int i = 0; i + 1 < k; i++) keep[k + i] = tin[lca(byTin[mine[i]], byTin[mine[i + 1]])];
            Arrays.sort(keep);
            int m = 0;
            for (int i = 0; i < keep.length; i++)
                if (m == 0 || keep[m - 1] != keep[i]) keep[m++] = keep[i];
            long total = 0;
            int same = 1;
            for (int i = m - 1; i > 0; i--) {
                int v = byTin[keep[i]];
                int top = lca(byTin[keep[i - 1]], v);
                int s = below[v];
                below[top] += s;
                int length = depth[v] - depth[top];
                total += (long) length * Math.min(s, k - s);  // viz: edge
                if (2 * s == k) same += length;
            }
            for (int i = 0; i < m; i++) below[byTin[keep[i]]] = 0;
            answers[g][0] = total;
            answers[g][1] = same;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        int[][] groups = new int[q][];
        for (int g = 0; g < q; g++) {
            groups[g] = new int[in.nextInt()];
            for (int i = 0; i < groups[g].length; i++) groups[g][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] a : meetingHalls(n, up, groups)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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

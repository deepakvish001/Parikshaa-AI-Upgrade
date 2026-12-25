import java.io.*;
import java.util.*;

public class Main {
    static void addAt(int[] tree, int i, int v) {
        for (; i < tree.length; i += i & -i) tree[i] += v;
    }
    // a[0] is hour 1; queries holds {l, r}. Return one count for each question.
    static int[] steadyCallers(int[] a, int[][] queries) {
        int n = a.length;
        int[] tree = new int[n + 1], last = new int[n + 1], before = new int[n + 1], low = new int[n + 1];
        int[] out = new int[queries.length];
        int[] head = new int[n + 1], nxt = new int[queries.length];
        Arrays.fill(head, -1);
        for (int k = 0; k < queries.length; k++) {
            nxt[k] = head[queries[k][1]];
            head[queries[k][1]] = k;
        }
        for (int r = 1; r <= n; r++) {
            int c = a[r - 1], p = last[c];
            if (p > 0) {
                addAt(tree, low[c] + 1, -1);
                addAt(tree, p + 1, 1);
                if (before[c] > 0 && r - p != p - before[c]) low[c] = before[c];
            }
            addAt(tree, low[c] + 1, 1);
            addAt(tree, r + 1, -1);  // viz: call
            before[c] = p;
            last[c] = r;
            for (int k = head[r]; k >= 0; k = nxt[k]) {
                int total = 0;
                for (int i = queries[k][0]; i > 0; i &= i - 1) total += tree[i];
                out[k] = total;
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : steadyCallers(a, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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

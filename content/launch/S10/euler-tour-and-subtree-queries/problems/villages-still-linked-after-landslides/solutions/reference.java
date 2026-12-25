import java.io.*;
import java.util.*;

public class Main {
    // parent[v] is the upper village of v (v = 2..n). Return one count for every query.
    static int[] linkedCounts(int n, int[] parent, int[][] queries) {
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
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int[] starts = new int[queries[i].length];
            for (int j = 0; j < starts.length; j++) starts[j] = tin[queries[i][j]];
            Arrays.sort(starts);
            int end = 0, total = 0;
            for (int t : starts) {
                if (t >= end) {  // viz: look
                    total += size[order[t]];
                    end = t + size[order[t]];
                }
            }
            answers[i] = n - total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        int[][] queries = new int[q][];
        for (int i = 0; i < q; i++) {
            queries[i] = new int[in.nextInt()];
            for (int j = 0; j < queries[i].length; j++) queries[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : linkedCounts(n, parent, queries)) out.append(a).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] tree, tin;

    // parent[v] for v = 2..n; event i is (kind[i], at[i]). Return the answers of the type 2 events.
    static List<Integer> highestReach(int n, int[] parent, int[] kind, int[] at) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] order = new int[n], stack = new int[n], size = new int[n + 1];
        tin = new int[n + 1];
        int top = 0, len = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            order[len++] = v;
            tin[v] = len;
            for (int c = head[v]; c != 0; c = next[c]) stack[top++] = c;
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        int[][] up = new int[16][n + 1];
        for (int v = 1; v <= n; v++) up[0][v] = v == 1 ? 1 : parent[v];
        for (int j = 1; j < 16; j++)
            for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
        boolean[] shut = new boolean[n + 1];
        tree = new int[n + 2];
        List<Integer> answers = new ArrayList<>();
        for (int e = 0; e < kind.length; e++) {
            int v = at[e];
            if (kind[e] == 1) {
                shut[v] = !shut[v];
                int step = shut[v] ? 1 : -1;
                add(n, tin[v], step);
                add(n, tin[v] + size[v], -step);
                continue;
            }
            int here = closedAbove(v);
            for (int j = 15; j >= 0; j--)
                if (closedAbove(up[j][v]) == here) v = up[j][v];
            answers.add(v);  // viz: drive
        }
        return answers;
    }

    static void add(int n, int i, int change) {
        for (; i <= n; i += i & -i) tree[i] += change;  // viz: toggle
    }

    static int closedAbove(int v) {
        int sum = 0;
        for (int i = tin[v]; i > 0; i &= i - 1) sum += tree[i];
        return sum;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        int[] kind = new int[q], at = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            at[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : highestReach(n, parent, kind, at)) out.append(a).append('\n');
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

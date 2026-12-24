import java.io.*;
import java.util.*;

public class Main {
    static void add(int[] tree, int i, int v) {
        for (; i < tree.length; i += i & -i) tree[i] += v;
    }

    static int upto(int[] tree, int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    static int[] onceOnly(int[] ids, int[][] queries) {
        int n = ids.length, q = queries.length;
        int[] tree = new int[n + 1], answers = new int[q];
        Integer[] order = new Integer[q];
        for (int i = 0; i < q; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> queries[a][1] - queries[b][1]);
        HashMap<Integer, int[]> seen = new HashMap<>();
        int nxt = 0;
        for (int r = 1; r <= n; r++) {
            int[] at = seen.computeIfAbsent(ids[r - 1], x -> new int[2]);
            int p1 = at[0], p2 = at[1];
            if (p1 > 0) add(tree, p1, -2);
            if (p2 > 0) add(tree, p2, 1);
            add(tree, r, 1);  // viz: entry
            at[0] = r;
            at[1] = p1;
            while (nxt < q && queries[order[nxt]][1] == r) {
                int j = order[nxt++];
                answers[j] = upto(tree, r) - upto(tree, queries[j][0] - 1);  // viz: answer
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] ids = new int[n];
        for (int i = 0; i < n; i++) ids[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : onceOnly(ids, queries)) out.append(a).append('\n');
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

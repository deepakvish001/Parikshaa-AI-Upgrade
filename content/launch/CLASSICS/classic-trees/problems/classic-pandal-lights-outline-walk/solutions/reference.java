import java.io.*;
import java.util.*;

public class Main {
    // Arrays use places 1..n. Return the lamp numbers on the outline.
    static java.util.List<Integer> treeOutline(int[] val, int[] lc, int[] rc) {
        java.util.List<Integer> out = new java.util.ArrayList<>();
        out.add(val[1]);
        if (lc[1] == 0 && rc[1] == 0) return out;
        for (int v = lc[1]; v != 0 && (lc[v] != 0 || rc[v] != 0); v = lc[v] != 0 ? lc[v] : rc[v]) {
            out.add(val[v]);  // viz: left
        }
        int[] st = new int[val.length + 1];
        int top = 0;
        st[top++] = 1;
        while (top > 0) {
            int v = st[--top];
            if (lc[v] == 0 && rc[v] == 0) {
                out.add(val[v]);  // viz: leaf
                continue;
            }
            if (rc[v] != 0) st[top++] = rc[v];
            if (lc[v] != 0) st[top++] = lc[v];
        }
        java.util.List<Integer> side = new java.util.ArrayList<>();
        for (int v = rc[1]; v != 0 && (lc[v] != 0 || rc[v] != 0); v = rc[v] != 0 ? rc[v] : lc[v]) {
            side.add(val[v]);  // viz: right
        }
        for (int i = side.size() - 1; i >= 0; i--) out.add(side.get(i));
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], lc = new int[n + 1], rc = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            lc[i] = in.nextInt();
            rc[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : treeOutline(val, lc, rc)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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

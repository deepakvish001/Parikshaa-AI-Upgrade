import java.io.*;
import java.util.*;

public class Main {
    // c[0..k-1] are the bags of groups 1..k. Return the row, or an empty array if impossible.
    static int[] arrange(int n, int k, int m, int[] c) {
        int blocks = n - m;
        int half = (blocks + 1) / 2;
        long most = 0;
        for (int x : c) most += Math.min(x, half);
        if (blocks < k || most < blocks) return new int[0];
        int[] own = new int[k];
        int spare = blocks - k;
        for (int g = 0; g < k; g++) {
            int more = Math.min(spare, Math.min(c[g], half) - 1);
            own[g] = 1 + more;  // viz: share
            spare -= more;
        }
        int[] start = new int[blocks + 2];
        for (int g = 0; g < k; g++) start[own[g]]++;
        for (int v = blocks, sum = 0; v >= 0; v--) {
            int here = start[v];
            start[v] = sum;
            sum += here;
        }
        int[] order = new int[k];
        for (int g = 0; g < k; g++) order[start[own[g]]++] = g;
        int[] slot = new int[blocks];
        int at = 0;
        for (int g : order) {
            for (int i = 0; i < own[g]; i++) {
                slot[at] = g;
                at += 2;
                if (at >= blocks) at = 1;
            }
        }
        int[] row = new int[n];
        boolean[] seen = new boolean[k];
        int pos = 0;
        for (int g : slot) {
            int len = seen[g] ? 1 : c[g] - own[g] + 1;
            seen[g] = true;
            for (int i = 0; i < len; i++) row[pos++] = g + 1;
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[] c = new int[k];
        for (int i = 0; i < k; i++) c[i] = in.nextInt();
        int[] row = arrange(n, k, m, c);
        StringBuilder out = new StringBuilder();
        if (row.length == 0) out.append(-1);
        for (int i = 0; i < row.length; i++) {
            if (i > 0) out.append(' ');
            out.append(row[i]);
        }
        System.out.println(out);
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

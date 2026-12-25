import java.io.*;
import java.util.*;

public class Main {
    // parent[v] is the parent of point v (v >= 2); ops[k] is {t, v}. Return the type 2 answers.
    static List<Integer> openSwitches(int n, int[] parent, int[][] ops) {
        int[] size = new int[n + 1], start = new int[n + 1], slot = new int[n + 1];
        for (int v = 1; v <= n; v++) size[v] = 1;
        for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
        start[1] = 1;
        slot[1] = 2;
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            start[v] = slot[p];
            slot[p] += size[v];
            slot[v] = start[v] + 1;
        }
        int[] tree = new int[n + 2], state = new int[n + 1];
        List<Integer> out = new ArrayList<>();
        for (int[] op : ops) {
            int t = op[0], v = op[1];
            if (t == 1) {
                state[v] ^= 1;
                int change = state[v] == 1 ? 1 : -1;  // viz: op
                for (int at = start[v]; at <= n; at += at & -at) tree[at] += change;
                for (int at = start[v] + size[v]; at <= n; at += at & -at) tree[at] -= change;
            } else {
                int total = 0;
                for (int at = start[v]; at > 0; at -= at & -at) total += tree[at];
                out.add(total);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        int[][] ops = new int[q][2];
        for (int[] op : ops) for (int k = 0; k < 2; k++) op[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : openSwitches(n, parent, ops)) sb.append(x).append('\n');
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

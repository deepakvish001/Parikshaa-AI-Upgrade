import java.io.*;
import java.util.*;

public class Main {
    // paths[i] is {u, v}. Return {count, smallest}, or {0, 0}.
    static int[] winningStalls(int n, int[][] paths) {
        int[] head = new int[n + 1];
        int[] next = new int[2 * paths.length];
        int[] to = new int[2 * paths.length];
        Arrays.fill(head, -1);
        int e = 0;
        for (int[] p : paths) {
            for (int side = 0; side < 2; side++) {
                to[e] = p[1 - side];
                next[e] = head[p[side]];
                head[p[side]] = e++;
            }
        }
        int[] parent = new int[n + 1];
        int[] order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int k = 0; k < size; k++) {
            int v = order[k];
            for (int at = head[v]; at >= 0; at = next[at]) {
                if (to[at] != parent[v]) {
                    parent[to[at]] = v;
                    order[size++] = to[at];
                }
            }
        }
        int[] good = new int[n + 1];
        for (int k = n - 1; k > 0; k--) {
            int v = order[k];
            good[parent[v]] += good[v] == 0 ? 1 : 0;  // viz: up
        }
        int[] below = good.clone();
        for (int k = 1; k < n; k++) {
            int v = order[k];
            int others = good[parent[v]] - (below[v] == 0 ? 1 : 0);
            good[v] += others == 0 ? 1 : 0;  // viz: down
        }
        int total = 0, first = 0;
        for (int s = 1; s <= n; s++) {
            if (good[s] > 0) {
                total++;
                if (first == 0) first = s;
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] paths = new int[n - 1][];
        for (int i = 0; i < n - 1; i++) paths[i] = new int[] {in.nextInt(), in.nextInt()};
        int[] answer = winningStalls(n, paths);
        System.out.println(answer[0] + " " + answer[1]);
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

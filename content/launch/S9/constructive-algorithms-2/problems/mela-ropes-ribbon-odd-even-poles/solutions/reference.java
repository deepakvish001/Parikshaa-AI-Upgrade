import java.io.*;
import java.util.*;

public class Main {
    // need[i] for pole i (1-based); rope j joins a[j] and b[j]. Return the pole of each rope, or null.
    static int[] tieRibbons(int n, int[] need, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int e = 0; e < 2 * m; e++) {
            int from = e % 2 == 0 ? a[e / 2] : b[e / 2];
            to[e] = e % 2 == 0 ? b[e / 2] : a[e / 2];
            next[e] = head[from];
            head[from] = e;
        }
        int[] parent = new int[n + 1], up = new int[n + 1], order = new int[n], got = new int[n + 1];
        Arrays.fill(up, -1);
        boolean[] seen = new boolean[n + 1], tree = new boolean[m];
        int size = 0;
        for (int root = 1; root <= n; root++) {
            if (seen[root]) continue;
            seen[root] = true;
            order[size++] = root;
            for (int at = size - 1; at < size; at++) {
                int u = order[at];
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int v = to[e];
                    if (!seen[v]) {
                        seen[v] = true;
                        parent[v] = u;
                        up[v] = e / 2;
                        tree[e / 2] = true;
                        order[size++] = v;  // viz: join
                    }
                }
            }
        }
        int[] chosen = new int[m];
        for (int j = 0; j < m; j++)
            if (!tree[j]) {
                chosen[j] = a[j];
                got[a[j]] ^= 1;
            }
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i], j = up[v];
            if (j < 0) {
                if (got[v] != need[v]) return null;
                continue;
            }
            int pole = got[v] != need[v] ? v : parent[v];
            chosen[j] = pole;
            got[pole] ^= 1;  // viz: give
        }
        return chosen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] need = new int[n + 1], a = new int[m], b = new int[m];
        for (int i = 1; i <= n; i++) need[i] = in.nextInt();
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        int[] chosen = tieRibbons(n, need, a, b);
        if (chosen == null) {
            System.out.println("NO");
            return;
        }
        System.out.println("YES");
        StringBuilder sb = new StringBuilder();
        for (int x : chosen) sb.append(x).append(' ');
        if (m > 0) System.out.println(sb.toString().trim());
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

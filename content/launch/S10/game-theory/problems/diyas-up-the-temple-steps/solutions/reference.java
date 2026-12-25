import java.io.*;
import java.util.*;

public class Main {
    // p[v] is the parent of stone v (v >= 2); a[1..n] are the diyas. Return the number of winning moves.
    static int countWinningMoves(int n, int d, int[] p, int[] a) {
        int[] depth = new int[n + 1], head = new int[n + 1], nxt = new int[n + 1], path = new int[n + 1];
        int total = 0;
        for (int v = 2; v <= n; v++) {
            nxt[v] = head[p[v]];
            head[p[v]] = v;
            depth[v] = depth[p[v]] + 1;
            if (depth[v] / d % 2 == 1) total ^= a[v];
        }
        if (total == 0) return 0;
        int[] stack = new int[n + 1];
        int size = 0, cnt = 0;
        stack[size++] = 1;
        while (size > 0) {
            int v = stack[--size];
            path[depth[v]] = v;
            for (int c = head[v]; c != 0; c = nxt[c]) stack[size++] = c;
            if (depth[v] / d % 2 == 1) {  // viz: stone
                if ((a[v] ^ total) < a[v]) cnt++;
            } else if (depth[v] >= d) {
                int u = path[depth[v] - d];
                int need = (a[u] ^ total) - a[u];
                if (need > 0 && need <= a[v]) cnt++;
            }
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] p = new int[n + 1], a = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        System.out.println(countWinningMoves(n, d, p, a));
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

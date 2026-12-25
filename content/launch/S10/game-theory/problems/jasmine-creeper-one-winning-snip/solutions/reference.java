import java.io.*;
import java.util.*;

public class Main {
    // p[v] is the parent of joint v (v >= 2). Return {count, smallest joint}.
    static int[] winningSnips(int n, int[] p) {
        int[] g = new int[n + 1], want = new int[n + 1];
        java.util.Arrays.fill(want, -1);
        for (int v = n; v >= 2; v--) g[p[v]] ^= g[v] + 1;
        want[1] = g[1] != 0 ? 0 : -1;
        int cnt = 0, first = 0;
        for (int v = 2; v <= n; v++) {
            int u = p[v];
            if (want[u] < 0) continue;  // viz: joint
            int branch = g[u] ^ (g[v] + 1) ^ want[u];
            if (branch == 0) {
                cnt++;
                if (first == 0) first = v;
            }
            want[v] = branch - 1;
        }
        return new int[] {cnt, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[] answer = winningSnips(n, p);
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

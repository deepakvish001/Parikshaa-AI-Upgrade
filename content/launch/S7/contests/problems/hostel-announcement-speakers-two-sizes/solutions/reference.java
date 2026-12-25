import java.io.*;
import java.util.*;

public class Main {
    static long cheapestSpeakers(int n, int[] p, int[] q, int[][] corridors) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        java.util.Arrays.fill(head, -1);
        int m = 0;
        for (int[] edge : corridors) {
            for (int t = 0; t < 2; t++) {
                int u = edge[t], v = edge[1 - t];
                to[m] = v;
                next[m] = head[u];
                head[u] = m++;
            }
        }
        int[] up = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            for (int k = head[x]; k >= 0; k = next[k]) {
                if (to[k] != up[x]) {
                    up[to[k]] = x;
                    order[size++] = to[k];
                }
            }
        }
        final long BIG = 1000000000000000000L;
        long[][] state = new long[n + 1][];
        for (int i = n - 1; i >= 0; i--) {
            int x = order[i];
            long only = 0, heard = BIG, quiet = 0, quietGot = BIG, none4 = 0, got4 = BIG, anySmall = 0, anyBig = 0;
            for (int k = head[x]; k >= 0; k = next[k]) {
                int y = to[k];
                if (y == up[x]) continue;
                long[] s = state[y];
                long a = s[0], b = s[1], c = s[2], d = s[3], e = s[4];
                long low = Math.min(b, Math.min(c, d));
                long mid = Math.min(low, e);
                heard = Math.min(Math.min(heard + Math.min(c, d), only + d), BIG);
                only = Math.min(only + c, BIG);
                quietGot = Math.min(Math.min(quietGot + low, quiet + b), BIG);
                quiet = Math.min(quiet + Math.min(c, d), BIG);
                got4 = Math.min(Math.min(got4 + mid, none4 + e), BIG);
                none4 = Math.min(none4 + low, BIG);
                anySmall = Math.min(anySmall + mid, BIG);
                anyBig += Math.min(a, mid);
            }
            long small = Math.min(anySmall + p[x], got4);
            state[x] = new long[] {quietGot, only, heard, small, anyBig + q[x]};  // viz: room
        }
        return Math.min(state[1][2], Math.min(state[1][3], state[1][4]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1], q = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) q[i] = in.nextInt();
        int[][] corridors = new int[n - 1][2];
        for (int[] edge : corridors) {
            edge[0] = in.nextInt();
            edge[1] = in.nextInt();
        }
        System.out.println(cheapestSpeakers(n, p, q, corridors));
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

import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the office above office i, for i = 2..n; a[i] is its bags. Index 0 is not used.
    static int winningMoves(long k, int[] p, long[] a) {
        int n = a.length - 1;
        long size = k + 1, total = 0;
        boolean[] odd = new boolean[n + 1];
        for (int v = 2; v <= n; v++) {
            odd[v] = !odd[p[v]];
            if (odd[v]) total ^= a[v] % size;
        }
        if (total == 0) return 0;
        int count = 0;
        for (int v = 2; v <= n; v++) {
            int u = odd[v] ? v : p[v];
            long now = a[u] % size, want = now ^ total;
            if (want < size) {
                long t = ((odd[v] ? now - want : want - now) + size) % size;
                if (t >= 1 && t <= a[v]) count++;  // viz: good
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        System.out.println(winningMoves(k, p, a));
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

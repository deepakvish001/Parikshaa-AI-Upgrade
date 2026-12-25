import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest packets (at least one) whose total leaves r when divided by m, or -1.
    static int fewestPackets(int n, int m, int r, int[] a) {
        int far = n + 1;
        int[] best = new int[m];
        java.util.Arrays.fill(best, far);
        for (int x : a) {
            int[] nxt = best.clone();
            nxt[x % m] = 1;
            for (int v = 0; v < m; v++) {
                int u = (v + x % m) % m;
                nxt[u] = Math.min(nxt[u], best[v] + 1);
            }
            best = nxt;  // viz: packet
        }
        return best[r] < far ? best[r] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int r = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fewestPackets(n, m, r, a));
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

import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the senior of worker i (p[1] = 0). offers holds {u, v, w}. Return the best total.
    static long bestRoutes(int n, int[] p, int[][] offers) {
        int[] size = new int[n + 1], enter = new int[n + 1], nxt = new int[n + 1];
        Arrays.fill(size, 1);
        for (int i = n; i > 1; i--) size[p[i]] += size[i];
        enter[1] = 1;
        nxt[1] = 2;
        for (int i = 2; i <= n; i++) {
            enter[i] = nxt[p[i]];
            nxt[p[i]] += size[i];
            nxt[i] = enter[i] + 1;
        }
        long[] tree = new long[n + 2], below = new long[n + 1];
        int[] first = new int[n + 1], after = new int[offers.length];
        Arrays.fill(first, -1);
        for (int k = 0; k < offers.length; k++) {
            after[k] = first[offers[k][1]];
            first[offers[k][1]] = k;
        }
        long total = 0;
        for (int v = n; v > 0; v--) {
            long best = below[v];
            for (int k = first[v]; k >= 0; k = after[k]) {
                long path = 0;
                for (int i = enter[offers[k][0]]; i > 0; i &= i - 1) path += tree[i];
                best = Math.max(best, offers[k][2] + below[v] + path);  // viz: offer
            }
            if (v > 1) {
                below[p[v]] += best;
                for (int i = enter[v]; i <= n; i += i & -i) tree[i] += below[v] - best;  // viz: keep
                for (int i = enter[v] + size[v]; i <= n; i += i & -i) tree[i] += best - below[v];
            }
            total = best;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        int[][] offers = new int[m][3];
        for (int[] o : offers)
            for (int j = 0; j < 3; j++) o[j] = in.nextInt();
        System.out.println(bestRoutes(n, p, offers));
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

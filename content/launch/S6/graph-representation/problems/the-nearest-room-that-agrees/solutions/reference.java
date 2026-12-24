import java.io.*;
import java.util.*;

public class Main {
    // corridor i joins a[i] and b[i] with length w[i]. Return the number of partner pairs.
    static int mutualPairs(int n, int[] a, int[] b, int[] w) {
        int[] length = new int[n + 1], best = new int[n + 1];
        for (int i = 0; i < a.length; i++) {
            int u = a[i], v = b[i], d = w[i];
            if (best[u] == 0 || d < length[u] || (d == length[u] && v < best[u])) {
                length[u] = d;
                best[u] = v;
            }
            if (best[v] == 0 || d < length[v] || (d == length[v] && u < best[v])) {
                length[v] = d;
                best[v] = u;  // viz: offer
            }
        }
        int pairs = 0;
        for (int u = 1; u <= n; u++) {
            int v = best[u];
            if (v > u && best[v] == u) pairs++;
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(mutualPairs(n, a, b, w));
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

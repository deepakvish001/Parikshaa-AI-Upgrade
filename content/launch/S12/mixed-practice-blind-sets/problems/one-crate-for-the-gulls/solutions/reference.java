import java.io.*;
import java.util.*;

public class Main {
    // Return the number of runs whose total mod m equals the remainder of one of their crates.
    static long fairLots(int m, int[] a) {
        long[] seen = new long[m];
        seen[0] = 1;
        long[][] saved = new long[m][m];
        int here = 0;
        long total = 0;
        for (int weight : a) {
            int v = weight % m;
            saved[v] = seen.clone();
            here = (here + v) % m;
            for (int u = 0; u < m; u++) total += saved[u][(here - u + m) % m];  // viz: end
            seen[here]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fairLots(m, a));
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

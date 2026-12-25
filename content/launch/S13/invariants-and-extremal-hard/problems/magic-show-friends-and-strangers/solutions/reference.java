import java.io.*;
import java.util.*;

public class Main {
    // Pair i is (us[i], vs[i]), members are 1..n. Return the fewest friend pairs.
    static int fewestPairs(int n, int k, int[] us, int[] vs) {
        int[] odd = new int[n + 1];
        for (int i = 0; i < us.length; i++) {
            odd[us[i]] ^= 1;
            odd[vs[i]] ^= 1;  // viz: pair
        }
        int half = 0;
        for (int x : odd) half += x;
        half /= 2;
        int m = us.length;
        if (k % 4 == 2) return 0;
        if (k % 4 == 0) return m % 2;
        if (k % 4 == 3 || (m - half) % 2 == 0) return half;
        return half > 0 ? half + 1 : 3;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (T-- > 0) {
            int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
            int[] us = new int[m], vs = new int[m];
            for (int i = 0; i < m; i++) {
                us[i] = in.nextInt();
                vs[i] = in.nextInt();
            }
            out.append(fewestPairs(n, k, us, vs)).append('\n');
        }
        System.out.print(out);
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

import java.io.*;
import java.util.*;

public class Main {
    // queries[i] is {l, r}, 1-based. Return one length for each.
    static int[] clippingOpenings(String p, String t, int[][] queries) {
        int m = p.length(), n = t.length();
        int[] pi = new int[m + 1];
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && p.charAt(i) != p.charAt(k)) k = pi[k];
            if (p.charAt(i) == p.charAt(k)) k++;
            pi[i + 1] = k;
        }
        int[] state = new int[n];
        k = 0;
        for (int i = 0; i < n; i++) {
            if (k == m) k = pi[k];
            while (k > 0 && t.charAt(i) != p.charAt(k)) k = pi[k];
            if (t.charAt(i) == p.charAt(k)) k++;
            state[i] = k;
        }
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int lim = queries[j][1] - queries[j][0] + 1;
            k = state[queries[j][1] - 1];  // viz: ask
            while (k > lim) {
                int d = k - pi[k];
                if (2 * d <= k) {
                    int low = d + k % d;
                    if (lim >= low) k -= (k - lim + d - 1) / d * d;
                    else k = pi[low];
                } else {
                    k = pi[k];
                }
            }
            out[j] = k;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String t = in.next();
        int q = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : clippingOpenings(p, t, queries)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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

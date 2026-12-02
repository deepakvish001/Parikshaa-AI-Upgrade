import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt();
            String s = in.next();
            // stop[k] = how many failed tries stop exactly after letter k (1-based).
            int[] stop = new int[n + 1];
            for (int i = 0; i < m; i++) {
                int k = in.nextInt();
                stop[k] += 1;  // viz: stop
            }
            // Letter k is tapped in the final try and in every failed try with p >= k.
            long[] total = new long[26];
            long run = 1;
            for (int k = n; k >= 1; k--) {
                run += stop[k];
                total[s.charAt(k - 1) - 'a'] += run;  // viz: letter
            }
            for (int c = 0; c < 26; c++) out.append(total[c]).append(c == 25 ? '\n' : ' ');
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

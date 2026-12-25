import java.io.*;
import java.util.*;

public class Main {
    static long mostRupees(String s, java.util.Map<String, Integer> pairs) {
        int n = s.length();
        final long NONE = -1000000000000000000L;
        long[][] pay = new long[26][26];
        for (java.util.Map.Entry<String, Integer> p : pairs.entrySet())
            pay[p.getKey().charAt(0) - 'a'][p.getKey().charAt(1) - 'a'] = p.getValue();
        long[][] full = new long[n + 1][n + 1];
        for (long[] row : full) java.util.Arrays.fill(row, NONE);
        for (int i = 0; i <= n; i++) full[i][i] = 0;
        for (int length = 2; length <= n; length += 2) {
            for (int i = 0; i + length <= n; i++) {
                int j = i + length;
                long value = pay[s.charAt(i) - 'a'][s.charAt(j - 1) - 'a'];
                long top = NONE;
                if (value > 0 && full[i + 1][j - 1] >= 0) top = full[i + 1][j - 1] + value;
                for (int k = i + 2; k < j; k += 2)
                    if (full[i][k] >= 0 && full[k][j] >= 0) top = Math.max(top, full[i][k] + full[k][j]);
                full[i][j] = top;  // viz: part
            }
        }
        long[] best = new long[n + 1];
        for (int j = 1; j <= n; j++) {
            best[j] = best[j - 1];
            for (int i = j - 2; i >= 0; i -= 2)
                if (full[i][j] >= 0) best[j] = Math.max(best[j], best[i] + full[i][j]);
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int m = in.nextInt();
        java.util.Map<String, Integer> pairs = new java.util.HashMap<>();
        for (int i = 0; i < m; i++) {
            String two = in.next();
            pairs.put(two, in.nextInt());
        }
        System.out.println(mostRupees(s, pairs));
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

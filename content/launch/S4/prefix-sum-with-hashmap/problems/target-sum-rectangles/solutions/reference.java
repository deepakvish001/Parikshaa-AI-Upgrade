import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        long[][] g = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextLong();
        long ans = 0;
        long[] col = new long[m];   // col[c] = sum of column c over the rows top..bot
        HashMap<Long, Integer> seen = new HashMap<>(2 * m + 2);   // prefix total -> how many prefixes so far have it
        for (int top = 0; top < n; top++) {
            Arrays.fill(col, 0);
            for (int bot = top; bot < n; bot++) {
                for (int c = 0; c < m; c++) col[c] += g[bot][c];
                // count the column stretches of col whose total is k
                seen.clear();
                seen.put(0L, 1);
                long pre = 0;
                for (int c = 0; c < m; c++) {
                    pre += col[c];
                    ans += seen.getOrDefault(pre - k, 0);
                    seen.merge(pre, 1, Integer::sum);   // viz: col
                }
            }
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

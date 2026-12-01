import java.io.*;
import java.util.*;

// Mistake: glues the codes together with no separator, so the row 1 11 and the column 11 1 both
// become "111" and are counted as equal.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[][] g = new String[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) g[r][c] = in.next();
        HashMap<String, Integer> rows = new HashMap<>();
        for (int r = 0; r < n; r++) {
            StringBuilder key = new StringBuilder();
            for (int c = 0; c < n; c++) key.append(g[r][c]);
            rows.merge(key.toString(), 1, Integer::sum);
        }
        long pairs = 0;
        for (int c = 0; c < n; c++) {
            StringBuilder key = new StringBuilder();
            for (int r = 0; r < n; r++) key.append(g[r][c]);
            pairs += rows.getOrDefault(key.toString(), 0);
        }
        System.out.println(pairs);
    }
}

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

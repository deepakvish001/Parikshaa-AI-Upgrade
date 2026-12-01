import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[][] g = new String[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) g[r][c] = in.next();
        // Each row becomes 1 key: its codes joined with a space. The space keeps "1 12" and "11 2" apart.
        HashMap<String, Integer> rows = new HashMap<>();
        for (int r = 0; r < n; r++) {
            StringBuilder key = new StringBuilder();
            for (int c = 0; c < n; c++) key.append(g[r][c]).append(' ');
            rows.merge(key.toString(), 1, Integer::sum);  // viz: row
        }
        // Each column, read top to bottom, is built the same way; it pairs with every equal row.
        long pairs = 0;
        for (int c = 0; c < n; c++) {
            StringBuilder key = new StringBuilder();
            for (int r = 0; r < n; r++) key.append(g[r][c]).append(' ');
            int found = rows.getOrDefault(key.toString(), 0);
            pairs += found;  // viz: col
        }
        System.out.println(pairs);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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

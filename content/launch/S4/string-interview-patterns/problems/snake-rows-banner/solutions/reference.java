import java.io.*;
import java.util.*;

public class Main {
    static String snake(int k, String s) {
        int n = s.length();
        if (k == 1 || k >= n) return s;   // 1 row, or a row for every character: the order does not change
        StringBuilder[] rows = new StringBuilder[k];   // only k < n rows here, never 10^6 empty ones
        for (int i = 0; i < k; i++) rows[i] = new StringBuilder();
        int r = 0, step = 1;              // start on the top row, moving down
        for (int i = 0; i < n; i++) {
            rows[r].append(s.charAt(i));  // viz: place
            if (r == 0) step = 1;
            else if (r == k - 1) step = -1;
            r += step;
        }
        StringBuilder out = new StringBuilder(n);
        for (StringBuilder row : rows) {
            out.append(row);  // viz: row
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder res = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            String s = in.next();
            res.append(snake(k, s)).append('\n');
        }
        System.out.print(res);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}

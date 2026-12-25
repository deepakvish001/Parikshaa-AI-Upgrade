import java.io.*;
import java.util.*;

public class Main {
    // Return 1..n, each once, in a fair order.
    static int[] arrange(int n) {
        int[] row = {1};
        for (int size = 1; size < n; size *= 2) {
            int[] grown = new int[Math.min(n, 2 * size)];
            int at = 0;
            for (int x : row)
                if (2 * x - 1 <= n) grown[at++] = 2 * x - 1;  // viz: odd
            for (int x : row)
                if (2 * x <= n) grown[at++] = 2 * x;  // viz: even
            row = grown;
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[] row = arrange(in.nextInt());
            for (int i = 0; i < row.length; i++) {
                if (i > 0) out.append(' ');
                out.append(row[i]);
            }
            out.append('\n');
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

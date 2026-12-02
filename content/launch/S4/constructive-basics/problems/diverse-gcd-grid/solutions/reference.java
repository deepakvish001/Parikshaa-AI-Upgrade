import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt(), c = in.nextInt();
            if (r == 1 && c == 1) {
                out.append("0\n");   // viz: zero
                continue;
            }
            for (int i = 1; i <= r; i++) {
                for (int j = 1; j <= c; j++) {
                    long val;
                    if (c == 1) {
                        // 1 column: the rows get the badges 2..r+1, the column gets gcd(2, 3, ...) = 1
                        val = i + 1;
                        out.append(val);   // viz: column
                    } else {
                        // row i gets the badge i, column j gets the badge r + j
                        val = (long) i * (r + j);
                        out.append(val);   // viz: cell
                    }
                    out.append(j < c ? ' ' : '\n');
                }
            }
        }
        System.out.print(out);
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

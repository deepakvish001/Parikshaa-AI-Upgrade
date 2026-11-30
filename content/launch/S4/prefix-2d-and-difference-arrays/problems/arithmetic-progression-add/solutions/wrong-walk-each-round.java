import java.io.*;
import java.util.*;

public class Main {
    // Correct but too slow: walks every round seat by seat. That is O(n) per round, about
    // 8.8 * 10^9 steps for 8 * 10^4 seats and 1.1 * 10^5 rounds that cover most of the row.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n + 1];
        for (int k = 0; k < m; k++) {
            int l = in.nextInt(), r = in.nextInt();
            for (int j = l; j <= r; j++) {
                a[j] += j - l + 1;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int j = 1; j <= n; j++) {
            out.append(a[j]).append(j < n ? ' ' : '\n');
        }
        System.out.print(out);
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
}

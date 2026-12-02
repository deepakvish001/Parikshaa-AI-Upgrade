import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 1; c <= t; c++) {
            int n = in.nextInt();  // viz: case
            if (n == 2 || n == 3) {
                // Roll number 2 has a neighbour, and every other roll number (1 or 3) is next to 2.
                out.append("-1\n");  // viz: none
                continue;
            }
            // All even roll numbers in order, then all odd ones: inside each half the gap is 2,
            // and where they meet the largest even (at least 4) stands next to 1.
            int[] p = new int[n];
            int k = 0;
            for (int v = 2; v <= n; v += 2) {
                p[k++] = v;  // viz: even
            }
            for (int v = 1; v <= n; v += 2) {
                p[k++] = v;  // viz: odd
            }
            for (int i = 0; i < n; i++) out.append(p[i]).append(i == n - 1 ? '\n' : ' ');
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 1; c <= t; c++) {
            int n = in.nextInt();  // viz: case
            if (n == 1) {
                // The only copy is the student's own copy, so no plan exists.
                out.append("-1\n");  // viz: none
                continue;
            }
            // Shift by one: student i checks copy i + 1, and student n checks copy 1.
            int[] p = new int[n + 1];
            for (int i = 1; i <= n; i++) {
                p[i] = i % n + 1;  // viz: place
            }
            for (int i = 1; i <= n; i++) {
                out.append(p[i]).append(i == n ? '\n' : ' ');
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

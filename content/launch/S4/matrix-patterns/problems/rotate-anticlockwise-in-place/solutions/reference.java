import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] a = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) a[i][j] = in.nextInt();
        // Step 1: transpose in place. Swap each pair above the diagonal (j > i) once.
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) {
                int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t;  // viz: swap
            }
        // Step 2: reverse every column = reverse the order of the rows (swap row top with row bot).
        int top = 0, bot = n - 1;
        while (top < bot) {
            int[] r = a[top]; a[top] = a[bot]; a[bot] = r;  // viz: rows
            top++;
            bot--;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) out.append(' ');
                out.append(a[i][j]);
            }
            out.append('\n');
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

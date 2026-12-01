import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] H = new int[n * m];   // H[r * m + c]: height of row r, column c (0-based)
        for (int i = 0; i < n * m; i++) H[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int c1 = in.nextInt(), c2 = in.nextInt();
            // TODO: follow the ranger's rule on columns c1..c2 and print the cell it stops on
            sb.append("0 0\n");
        }
        System.out.print(sb);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}

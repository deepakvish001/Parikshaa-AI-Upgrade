import java.io.*;
import java.util.*;

// Mistake: keeps the row and column totals in int. A line of big values passes 2^31 - 1 and
// wraps around; a wrapped total can land on a column total it is not equal to.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] row = new int[n], col = new int[m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                int x = in.nextInt();
                row[i] += x;
                col[j] += x;
            }
        long count = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (row[i] == col[j]) count++;
        System.out.println(count);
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

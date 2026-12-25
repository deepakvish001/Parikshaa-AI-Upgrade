import java.io.*;
import java.util.*;

public class Main {
    // change[i][j] is the change of money in town (i, j). Return the smallest start, or -1.
    static int startMoney(int[][] change, int cap) {
        int n = change.length, m = change[0].length;
        int closed = cap + 1;
        int[] need = new int[m];
        Arrays.fill(need, closed);
        for (int i = n - 1; i >= 0; i--) {
            for (int j = m - 1; j >= 0; j--) {
                int after = Math.min(need[j], j + 1 < m ? need[j + 1] : closed);
                if (i == n - 1 && j == m - 1) after = 0;
                int before = Math.max(0, after - change[i][j]);
                need[j] = (after <= cap && before <= cap) ? before : closed;  // viz: town
            }
        }
        return need[0] <= cap ? need[0] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), cap = in.nextInt();
        int[][] change = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) change[i][j] = in.nextInt();
        System.out.println(startMoney(change, cap));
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

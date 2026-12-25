import java.io.*;
import java.util.*;

public class Main {
    // rows[j] is the row of carton j; rows[0] is not used.
    static class CartonReader {
        private final int[][] rows;
        private final int[] carton;
        private final int[] at;
        private int top = 0;
        CartonReader(int[][] rows) {
            this.rows = rows;
            carton = new int[rows.length];
            at = new int[rows.length];
            carton[0] = 1;
            top = 1;
        }
        boolean hasNext() {
            while (top > 0) {
                int[] row = rows[carton[top - 1]];
                int i = at[top - 1];
                if (i == row.length) {
                    top--;  // viz: close
                } else if (row[i] < 0) {
                    at[top - 1]++;
                    carton[top] = -row[i];
                    at[top] = 0;
                    top++;  // viz: open
                } else {
                    return true;
                }
            }
            return false;
        }
        int next() {
            if (!hasNext()) return -1;
            return rows[carton[top - 1]][at[top - 1]++];  // viz: take
        }
        int skip() {
            if (!hasNext()) return 0;
            top--;  // viz: drop
            return 1;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int q = in.nextInt();
        int[][] rows = new int[m + 1][0];
        for (int i = 1; i <= m; i++) {
            rows[i] = new int[in.nextInt()];
            for (int j = 0; j < rows[i].length; j++) rows[i][j] = in.nextInt();
        }
        CartonReader reader = new CartonReader(rows);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("next")) out.append(reader.next());
            else if (op.equals("skip")) out.append(reader.skip());
            else out.append(reader.hasNext() ? 1 : 0);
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

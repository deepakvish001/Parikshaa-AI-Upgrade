import java.io.*;
import java.util.*;

// Mistake: keeps the line totals in int. Every visitor count fits in an int, but a line of 250
// plots with 10^9 visitors each totals 2.5 * 10^11, which wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer tk = new StreamTokenizer(br);
        tk.nextToken();
        int t = (int) tk.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            tk.nextToken();
            int n = (int) tk.nval;
            tk.nextToken();
            int m = (int) tk.nval;
            int[][] a = new int[n][m];
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    tk.nextToken();
                    a[i][j] = (int) tk.nval;
                }
            int[] slash = new int[n + m - 1];
            int[] back = new int[n + m - 1];
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    slash[i + j] += a[i][j];
                    back[i - j + m - 1] += a[i][j];
                }
            int best = -1;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    int seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
                    if (seen > best) best = seen;
                }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}

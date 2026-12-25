import java.io.*;
import java.util.*;

public class Main {
    // a is the row of patrol sizes. Return {fewest patrols, largest possible patrol}.
    static long[] fewestPatrols(long[] a) {
        int n = a.length;
        long[] total = new long[n + 1];
        long largest = 0;
        for (int i = 0; i < n; i++) {
            total[i + 1] = total[i] + a[i];
            largest = Math.max(largest, a[i]);
        }
        boolean[][] can = new boolean[n][n];
        for (int i = n - 1; i >= 0; i--) {
            can[i][i] = true;
            int k = i;
            for (int j = i + 1; j < n; j++) {
                long whole = total[j + 1] - total[i];
                while (3 * (total[k + 1] - total[i]) < whole) k++;
                for (int m = k; m < j && 3 * (total[m + 1] - total[i]) <= 2 * whole; m++) {
                    if (can[i][m] && can[m + 1][j]) {
                        can[i][j] = true;  // viz: join
                        largest = Math.max(largest, whole);
                        break;
                    }
                }
            }
        }
        int[] best = new int[n + 1];
        for (int j = 0; j < n; j++) {
            best[j + 1] = n + 1;
            for (int i = 0; i <= j; i++)
                if (can[i][j]) best[j + 1] = Math.min(best[j + 1], best[i] + 1);
        }
        return new long[] {best[n], largest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] answer = fewestPatrols(a);
        System.out.println(answer[0] + " " + answer[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    static int blockSteps(String a, String b, int k) {
        int n = a.length(), m = b.length();
        int[][] best = new int[n + 1][m + 1];
        int[] run = new int[m + 1];
        int[] stop = new int[m + 1];
        for (int i = 1; i <= n; i++) {
            int[] newRun = new int[m + 1];
            int[] newStop = new int[m + 1];
            for (int j = 1; j <= m; j++) {
                int top = Math.max(best[i - 1][j], best[i][j - 1]);
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    int len = run[j - 1] + 1;
                    newRun[j] = len;
                    if (len >= k) {
                        int value = best[i - k][j - k] + k;
                        if (len > k && stop[j - 1] + 1 > value) value = stop[j - 1] + 1;
                        newStop[j] = value;  // viz: block
                        if (value > top) top = value;
                    }
                }
                best[i][j] = top;
            }
            run = newRun;
            stop = newStop;
        }
        return best[n][m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String a = in.next();
        String b = in.next();
        System.out.println(blockSteps(a, b, k));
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

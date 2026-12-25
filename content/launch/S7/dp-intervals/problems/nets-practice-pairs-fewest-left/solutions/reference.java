import java.io.*;
import java.util.*;

public class Main {
    static int fewestLeft(int[] a) {
        int n = a.length;
        // clear[i][j]: cricketers i .. j-1 can all leave
        boolean[][] clear = new boolean[n + 1][n + 1];
        for (int i = 0; i <= n; i++) clear[i][i] = true;
        for (int i = n - 2; i >= 0; i--) {
            for (int end = i + 2; end <= n; end += 2) {
                for (int k = i + 1; k < end; k += 2) {
                    if (Math.abs(a[i] - a[k]) <= 1 && clear[i + 1][k] && clear[k + 1][end]) {
                        clear[i][end] = true;
                        break;
                    }
                }
            }
        }
        int[] left = new int[n + 1];
        for (int end = 1; end <= n; end++) {
            int low = left[end - 1] + 1;
            for (int start = end - 2; start >= 0; start -= 2)
                if (clear[start][end]) low = Math.min(low, left[start]);
            left[end] = low;  // viz: prefix
        }
        return left[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fewestLeft(a));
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

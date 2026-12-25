import java.io.*;
import java.util.*;

public class Main {
    // a[i]: minutes for patch i. Return the number of stretches the starter loses.
    static long lostStretches(int[] a, long p, long q) {
        int n = a.length;
        long[] s = new long[n + 1];
        for (int i = 0; i < n; i++) s[i + 1] = s[i] + a[i];
        int[][] col = new int[n + 2][n + 1];
        col[n][n] = 1;
        long total = 0;
        int lo = n + 1, hi = n + 1;
        int[] cnt = new int[n + 2];
        for (int i = n - 1; i >= 0; i--) {
            while (lo > i + 1 && s[lo - 1] >= s[i] + p) lo--;
            while (hi > i + 1 && s[hi - 1] > s[i] + q) hi--;
            col[i][i] = 1;
            cnt[i] = 0;
            cnt[i + 1] = 1;
            int x = i, y = i;
            for (int j = i + 1; j <= n; j++) {
                while (x < j && s[x] < s[j] - q) x++;
                while (s[y] <= s[j] - p) y++;
                int lost = (col[lo][j] > col[hi][j] || cnt[y] > cnt[x]) ? 0 : 1;
                total += lost;  // viz: state
                cnt[j + 1] = cnt[j] + lost;
                col[i][j] = col[i + 1][j] + lost;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong(), q = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(lostStretches(a, p, q));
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

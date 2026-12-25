import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[j] = {minutes, cut-off} of the two trucks. Return the earliest finish, or -1.
    static int cleanFinish(int s, int[][] a, int[][] b) {
        final int never = 1000000000;
        int n = a.length, m = b.length;
        int[] onion = new int[m + 1], potato = new int[m + 1];
        Arrays.fill(onion, never);
        Arrays.fill(potato, never);
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                int first = never, second = never;
                if (i == 0 && j == 0) first = second = 0;
                if (i > 0) {
                    first = Math.min(onion[j], potato[j] + s) + a[i - 1][0];
                    if (first > a[i - 1][1]) first = never;
                }
                if (j > 0) {
                    second = Math.min(potato[j - 1], onion[j - 1] + s) + b[j - 1][0];
                    if (second > b[j - 1][1]) second = never;
                }
                onion[j] = first;
                potato[j] = second;  // viz: cell
            }
        }
        int best = Math.min(onion[m], potato[m]);
        return best >= never ? -1 : best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[][] a = new int[n][2], b = new int[m][2];
        for (int i = 0; i < n; i++) a[i][0] = in.nextInt();
        for (int i = 0; i < n; i++) a[i][1] = in.nextInt();
        for (int i = 0; i < m; i++) b[i][0] = in.nextInt();
        for (int i = 0; i < m; i++) b[i][1] = in.nextInt();
        System.out.println(cleanFinish(s, a, b));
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

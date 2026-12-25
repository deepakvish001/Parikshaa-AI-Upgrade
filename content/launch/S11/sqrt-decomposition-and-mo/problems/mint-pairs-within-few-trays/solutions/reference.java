import java.io.*;
import java.util.*;

public class Main {
    // mint is 0-based: mint[i] is the mint of tray i. Return one count for each question (a[k], b[k]).
    static long[] mintPairs(int n, int D, int[] mint, int[] a, int[] b) {
        int limit = Math.max(1, (int) Math.sqrt(n));
        int[] size = new int[n + 1];
        for (int m : mint) size[m]++;
        int[][] trays = new int[n + 1][];
        for (int m = 0; m <= n; m++) trays[m] = new int[size[m]];
        int[] filled = new int[n + 1];
        for (int i = 0; i < n; i++) trays[mint[i]][filled[mint[i]]++] = i;
        long[][] after = new long[n + 1][], ahead = new long[n + 1][];
        long[] out = new long[a.length];
        for (int k = 0; k < a.length; k++) {
            int x = a[k], y = b[k];
            int[] first = trays[x], second = trays[y];
            long total = 0;
            if (first.length > limit) {
                if (after[x] == null) {
                    after[x] = new long[n + 1];
                    int inside = 0;
                    for (int j = 0; j < n; j++) {
                        if (j > D && mint[j - D - 1] == x) inside--;
                        after[x][mint[j]] += inside;
                        if (mint[j] == x) inside++;
                    }
                }
                total = after[x][y];
            } else if (second.length > limit) {
                if (ahead[y] == null) {
                    ahead[y] = new long[n + 1];
                    int inside = 0;
                    for (int i = n - 1; i >= 0; i--) {
                        if (i + D + 1 < n && mint[i + D + 1] == y) inside--;
                        ahead[y][mint[i]] += inside;
                        if (mint[i] == y) inside++;
                    }
                }
                total = ahead[y][x];
            } else {
                int low = 0, high = 0;
                for (int i : first) {
                    while (low < second.length && second[low] <= i) low++;
                    while (high < second.length && second[high] <= i + D) high++;
                    total += high - low;
                }
            }
            out[k] = total;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), D = in.nextInt();
        int[] mint = new int[n], a = new int[q], b = new int[q];
        for (int i = 0; i < n; i++) mint[i] = in.nextInt();
        for (int k = 0; k < q; k++) {
            a[k] = in.nextInt();
            b[k] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : mintPairs(n, D, mint, a, b)) sb.append(v).append('\n');
        System.out.print(sb);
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

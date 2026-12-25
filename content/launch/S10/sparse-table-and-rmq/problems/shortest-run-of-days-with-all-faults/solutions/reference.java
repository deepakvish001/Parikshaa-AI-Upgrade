import java.io.*;
import java.util.*;

public class Main {
    // queries[j] is {l, r}, 1-based. Return one answer per query.
    static int[] shortestRun(int[] a, int x, int[][] queries) {
        int n = a.length;
        int[] last = new int[30], end = new int[n];
        Arrays.fill(last, n);
        int[][] table = new int[16][];
        table[0] = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            int latest = 0;
            for (int b = 0; b < 30; b++) {
                if ((x >> b & 1) == 0) continue;
                if ((a[i] >> b & 1) != 0) last[b] = i;
                latest = Math.max(latest, last[b]);
            }
            end[i] = latest;
            table[0][i] = latest < n ? latest - i + 1 : n + 1;
        }
        for (int k = 1; (1 << k) <= n; k++) {
            table[k] = new int[n - (1 << k) + 1];
            for (int i = 0; i < table[k].length; i++) table[k][i] = Math.min(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
        }
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int start = queries[j][0] - 1, r = queries[j][1] - 1;
            int low = 0, high = n;
            while (low < high) {
                int mid = (low + high) / 2;
                if (end[mid] <= r) low = mid + 1;
                else high = mid;
            }
            int ans = -1;
            if (low > start) {
                int k = 31 - Integer.numberOfLeadingZeros(low - start);
                ans = Math.min(table[k][start], table[k][low - (1 << k)]);
            }
            out[j] = ans;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), x = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : shortestRun(a, x, queries)) sb.append(v).append('\n');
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

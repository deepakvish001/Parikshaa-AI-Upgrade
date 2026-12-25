import java.io.*;
import java.util.*;

public class Main {
    // queries[j] is {l, r}, 1-based. Return one number per query.
    static int[] mostPoles(int[] a, int[][] queries) {
        int n = a.length;
        int[][] table = new int[16][];
        table[0] = a;
        for (int k = 1; (1 << k) <= n; k++) {
            table[k] = new int[n - (1 << k) + 1];
            for (int i = 0; i < table[k].length; i++) table[k][i] = Math.max(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
        }
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0], r = queries[j][1];
            int low = 0, high = r - l + 1;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                int end = r - mid + 1;
                int k = 31 - Integer.numberOfLeadingZeros(end - l + 1);
                if (Math.max(table[k][l - 1], table[k][end - (1 << k)]) >= mid) low = mid;
                else high = mid - 1;
            }
            out[j] = low;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : mostPoles(a, queries)) sb.append(x).append('\n');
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

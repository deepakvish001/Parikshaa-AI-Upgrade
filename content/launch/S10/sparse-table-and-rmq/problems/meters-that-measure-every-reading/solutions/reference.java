import java.io.*;
import java.util.*;

public class Main {
    static int common(int x, int y) {
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    static int below(int[] c, Integer[] order, int value, int place) {
        int lo = 0, hi = order.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int i = order[mid];
            if (c[i] < value || (c[i] == value && i < place)) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // queries[j] is {l, r}, 1-based. Return one count per query.
    static int[] baseCount(int[] c, int[][] queries) {
        int n = c.length;
        int[][] table = new int[16][];
        table[0] = c;
        for (int k = 1; (1 << k) <= n; k++) {
            table[k] = new int[n - (1 << k) + 1];
            for (int i = 0; i < table[k].length; i++) table[k][i] = common(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> c[x] != c[y] ? Integer.compare(c[x], c[y]) : Integer.compare(x, y));
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0], r = queries[j][1];
            int k = 31 - Integer.numberOfLeadingZeros(r - l + 1);
            int g = common(table[k][l - 1], table[k][r - (1 << k)]);
            int ans = below(c, order, g, r) - below(c, order, g, l - 1);
            out[j] = ans;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : baseCount(c, queries)) sb.append(x).append('\n');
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

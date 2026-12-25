import java.io.*;
import java.util.*;

public class Main {
    static long picks;

    static int below(int[] tree, int i) {
        int found = 0;
        for (; i > 0; i &= i - 1) found += tree[i];
        return found;
    }

    // card holds n numbers. Set picks and return the final row.
    static long[] settleCards(int n, long[] card) {
        long[] head = new long[n - 1];
        long[] values = new long[2 * (n - 1)];
        long s = 0;
        for (int i = 0; i + 1 < n; i++) {
            s += card[i];
            head[i] = s;
            values[2 * i] = s;
            values[2 * i + 1] = -s;
        }
        long whole = s + card[n - 1];
        Arrays.sort(values);
        int m = 0;
        for (int i = 0; i < values.length; i++)
            if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
        int[] tree = new int[m + 1];
        picks = 0;
        for (int seen = 0; seen < head.length; seen++) {
            long p = head[seen];
            int at = Arrays.binarySearch(values, 0, m, p) + 1;
            int other = Arrays.binarySearch(values, 0, m, -p) + 1;
            int bigger = seen - below(tree, at);
            int cancel = below(tree, other - 1);
            picks += (long) bigger + cancel + (p < 0 ? 1 : 0);  // viz: count
            for (int i = at; i <= m; i += i & -i) tree[i]++;
        }
        for (int i = 0; i < head.length; i++) head[i] = Math.abs(head[i]);
        Arrays.sort(head);
        long[] row = new long[n];
        long before = 0;
        for (int i = 0; i < head.length; i++) {
            row[i] = head[i] - before;
            before = head[i];
        }
        row[n - 1] = whole - before;
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] card = new long[n];
        for (int i = 0; i < n; i++) card[i] = in.nextLong();
        long[] row = settleCards(n, card);
        StringBuilder out = new StringBuilder();
        out.append(picks).append('\n');
        for (int i = 0; i < n; i++) out.append(row[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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

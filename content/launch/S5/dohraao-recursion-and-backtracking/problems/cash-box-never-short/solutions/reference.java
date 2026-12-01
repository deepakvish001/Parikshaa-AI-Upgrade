import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] vals, leftCopies, path, firstOrder;
    static int depth = 0;
    static long countAll = 0;

    static void build(int balance) {
        if (depth == n) {
            countAll++;  // viz: leaf
            if (firstOrder == null) firstOrder = path.clone();
            return;
        }
        for (int j = 0; j < vals.length; j++) {
            if (leftCopies[j] == 0) continue;
            int v = vals[j];
            if (balance + v < 0) continue;  // viz: short
            leftCopies[j]--;
            path[depth++] = v;  // viz: place
            build(balance + v);
            depth--;
            leftCopies[j]++;
        }
    }

    // Group equal amounts: vals in increasing order, leftCopies[j] = copies of vals[j] not placed yet.
    static long countOrders(int[] a, int c) {
        n = a.length;
        int[] s = a.clone();
        Arrays.sort(s);
        int m = 0;
        for (int i = 0; i < n; i++) if (i == 0 || s[i] != s[i - 1]) m++;
        vals = new int[m];
        leftCopies = new int[m];
        int j = -1;
        for (int i = 0; i < n; i++) {
            if (i == 0 || s[i] != s[i - 1]) vals[++j] = s[i];
            leftCopies[j]++;
        }
        path = new int[n];
        build(c);
        return countAll;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int nn = in.nextInt();
        int c = in.nextInt();
        int[] a = new int[nn];
        for (int i = 0; i < nn; i++) a[i] = in.nextInt();
        long count = countOrders(a, c);
        StringBuilder out = new StringBuilder();
        out.append(count).append('\n');
        if (count > 0) {
            for (int i = 0; i < nn; i++) out.append(firstOrder[i]).append(i + 1 < nn ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

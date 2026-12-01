import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] a, path, firstOrder;
    static boolean[] used;
    static int depth = 0;
    static long countAll = 0;

    // Wrong: it skips an entry equal to the one just before it (a[i] == a[i - 1] && !used[i - 1]),
    // the usual trick against repeats, but it never sorts the entries, so equal amounts that are
    // not next to each other are still tried twice. It also tries amounts in input order, so the
    // first order it finds need not be the smallest.
    static void build(int balance) {
        if (depth == n) {
            countAll++;
            if (firstOrder == null) firstOrder = path.clone();
            return;
        }
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;
            if (balance + a[i] < 0) continue;
            used[i] = true;
            path[depth++] = a[i];
            build(balance + a[i]);
            depth--;
            used[i] = false;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        int c = in.nextInt();
        a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        used = new boolean[n];
        path = new int[n];
        build(c);
        StringBuilder out = new StringBuilder();
        out.append(countAll).append('\n');
        if (countAll > 0) for (int i = 0; i < n; i++) out.append(firstOrder[i]).append(i + 1 < n ? ' ' : '\n');
        System.out.print(out);
    }
}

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

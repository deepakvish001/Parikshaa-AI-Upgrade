import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000;
    static int[] cnt = new int[MAXV + 1];  // one count array for every round, made once

    // Count the values of this round. A box that reaches 2 means a repeat.
    // Before returning, set back to 0 only the boxes this round used.
    static boolean allDistinct(int[] a) {
        boolean ok = true;
        for (int i = 0; i < a.length; i++) {
            int x = a[i];
            cnt[x]++;
            int times = cnt[x];  // viz: count
            if (times == 2) ok = false;
        }
        for (int x : a) cnt[x] = 0;
        return ok;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(allDistinct(a) ? "YES" : "NO").append('\n');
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

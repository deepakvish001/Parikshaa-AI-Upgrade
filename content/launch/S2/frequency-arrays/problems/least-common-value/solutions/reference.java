import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000;

    static int leastCommon(int[] a) {
        int[] cnt = new int[MAXV + 1];
        for (int x : a) cnt[x]++;
        // Start bestCount above any real count. Skip boxes with 0: those stamps nobody has.
        // Walking up with strict < keeps the smaller number on a tie.
        int best = 0;
        int bestCount = a.length + 1;
        for (int v = 1; v <= MAXV; v++) {
            if (cnt[v] > 0) {
                int c = cnt[v];  // viz: look
                if (c < bestCount) {
                    best = v;
                    bestCount = c;  // viz: better
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(leastCommon(a));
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

import java.io.*;
import java.util.*;

public class Main {
    // Split a around the value x: first every card < x, then every card == x, then every card > x.
    // Inside each group the cards keep the order they had in a (a stable split), so we use three new arrays.
    static int[] stableThreeWay(int[] a, int x, int[] cnt) {
        int n = a.length;
        int[] less = new int[n], equal = new int[n], greater = new int[n];
        int nl = 0, ne = 0, ng = 0;
        for (int i = 0; i < n; i++) {
            int v = a[i];
            if (v < x) {
                less[nl++] = v;  // viz: less
            } else if (v == x) {
                equal[ne++] = v;  // viz: equal
            } else {
                greater[ng++] = v;  // viz: greater
            }
        }
        // The three group sizes; the equal group can be empty when x is not in a.
        cnt[0] = nl;
        cnt[1] = ne;
        cnt[2] = ng;
        int[] res = new int[n];
        System.arraycopy(less, 0, res, 0, nl);
        System.arraycopy(equal, 0, res, nl, ne);
        System.arraycopy(greater, 0, res, nl + ne, ng);
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), x = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] cnt = new int[3];
        int[] res = stableThreeWay(a, x, cnt);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(res[i]);
        }
        out.append('\n').append(cnt[0]).append(' ').append(cnt[1]).append(' ').append(cnt[2]).append('\n');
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

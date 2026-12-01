import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long cap, need;
    static long[] s, f;

    static int countSets(int i, long size, long fun) {
        // Prune: sizes are positive, so a set that is already too big only gets bigger.
        if (size > cap) {
            return 0;  // viz: cut
        }
        // Base case: every episode has been decided (picked or skipped).
        if (i == n) {
            int ok = fun >= need ? 1 : 0;  // viz: leaf
            return ok;
        }
        // Pick episode i, then skip it. The two branches together cover every set.
        // size is long: four episodes of 10^9 bytes already pass 2^31.
        int pick = countSets(i + 1, size + s[i], fun + f[i]);
        int skip = countSets(i + 1, size, fun);
        int total = pick + skip;  // viz: combine
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        cap = in.nextLong();
        need = in.nextLong();
        s = new long[n];
        f = new long[n];
        for (int i = 0; i < n; i++) s[i] = in.nextLong();
        for (int i = 0; i < n; i++) f[i] = in.nextLong();
        System.out.println(countSets(0, 0, 0));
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] kept;  // amounts left on the page, oldest first
    static int keptSize;

    // Returns the number of strike-offs; kept[0..keptSize) gets the amounts left on the page.
    static int strikeOff(int[] a) {
        int n = a.length;
        kept = new int[n];
        keptSize = 0;
        long[] pre = new long[n + 1];  // pre[t] = sum of the first t kept lines; up to 10^10: long
        HashMap<Long, Integer> where = new HashMap<>(2 * n + 2);  // prefix sum -> its index in pre
        where.put(0L, 0);
        int strikes = 0;
        for (int v : a) {
            long p = pre[keptSize] + v;
            Integer found = where.get(p);
            if (found != null) {
                // The kept lines after index t, together with v, add up to 0: strike them all.
                int t = found;
                while (keptSize > t) {
                    where.remove(pre[keptSize]);
                    keptSize--;
                }
                strikes++;  // viz: strike
            } else {
                kept[keptSize] = v;
                keptSize++;
                pre[keptSize] = p;
                where.put(p, keptSize);  // viz: keep
            }
        }
        return strikes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int strikes = strikeOff(a);
        StringBuilder out = new StringBuilder();
        out.append(strikes).append(' ').append(keptSize).append('\n');
        for (int i = 0; i < keptSize; i++) {
            if (i > 0) out.append(' ');
            out.append(kept[i]);
        }
        if (keptSize > 0) out.append('\n');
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

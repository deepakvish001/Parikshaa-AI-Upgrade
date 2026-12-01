import java.io.*;
import java.util.*;

public class Main {
    static int[] kept;
    static int keptSize;

    // Mistake: the prefix sums are int. After many big credits the sum passes 2^31 - 1 and wraps;
    // a wrapped sum can equal an old one although the lines in between do not add up to 0.
    static int strikeOff(int[] a) {
        int n = a.length;
        kept = new int[n];
        keptSize = 0;
        int[] pre = new int[n + 1];
        HashMap<Integer, Integer> where = new HashMap<>(2 * n + 2);
        where.put(0, 0);
        int strikes = 0;
        for (int v : a) {
            int p = pre[keptSize] + v;
            Integer found = where.get(p);
            if (found != null) {
                int t = found;
                while (keptSize > t) {
                    where.remove(pre[keptSize]);
                    keptSize--;
                }
                strikes++;
            } else {
                kept[keptSize] = v;
                keptSize++;
                pre[keptSize] = p;
                where.put(p, keptSize);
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

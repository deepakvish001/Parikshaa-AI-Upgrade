import java.io.*;
import java.util.*;

public class Main {
    // Returns {work(m), work(m + 1)}. On every level of the tree the piles have only
    // two neighbouring sizes, so the two values travel together. Depth is about log2(m) <= 57.
    // The biggest answer (n = 10^17) is about 5.66 * 10^18: it fits in long (max about 9.22 * 10^18).
    static long[] workPair(long m) {
        if (m == 1) {
            long[] result = {0, 2};  // viz: base
            return result;
        }
        long h = m / 2;
        // Leap of faith: workPair(h) already gives work(h) and work(h + 1).
        long[] sub = workPair(h);
        long a = sub[0], b = sub[1];
        long lo, hi;
        if (m % 2 == 0) {
            // m = 2h splits into h + h; m + 1 = 2h + 1 splits into h + (h + 1).
            lo = m + 2 * a;
            hi = m + 1 + a + b;
        } else {
            // m = 2h + 1 splits into h + (h + 1); m + 1 = 2h + 2 splits into (h + 1) + (h + 1).
            lo = m + a + b;
            hi = m + 1 + 2 * b;
        }
        long[] result = {lo, hi};  // viz: combine
        return result;
    }

    static long mergeWork(long n) {
        return workPair(n)[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(mergeWork(n)).append('\n');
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

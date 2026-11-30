import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in), q = (int) nextLong(in);
        long[] pre = new long[n];
        for (int i = 0; i < n; i++) pre[i] = nextLong(in);
        // Arrays.parallelPrefix turns the amounts into running totals in place (long, not int).
        Arrays.parallelPrefix(pre, Long::sum);                                 // viz: add
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long t = nextLong(in);
            // Java has no lower_bound, and Arrays.binarySearch may stop on ANY of several equal
            // totals (days that sold 0), so this is a hand-written lower_bound.
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                if (pre[mid] < t) lo = mid + 1;
                else hi = mid;
            }
            out.append(lo < n ? String.valueOf(lo + 1) : "NEVER").append('\n');  // viz: ask
        }
        System.out.print(out);
    }

    private static long nextLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0') c = in.read();
        long r = 0;
        while (c >= '0') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return r;
    }
}

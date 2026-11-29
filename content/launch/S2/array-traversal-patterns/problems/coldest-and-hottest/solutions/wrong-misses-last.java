import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while i < n - 1, so the last reading is never looked at.
    // If the last reading is the coldest or the hottest, the answer is wrong.
    static long[] coldestAndHottest(long[] a) {
        long lo = a[0];
        long hi = a[0];
        for (int i = 1; i < a.length - 1; i++) {
            if (a[i] < lo) lo = a[i];
            if (a[i] > hi) hi = a[i];
        }
        return new long[] {lo, hi};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] r = coldestAndHottest(a);
        System.out.println(r[0] + " " + r[1]);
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

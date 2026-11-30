import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses x >= first for the "new largest" step. A second copy of the top
    // score pushes the top score itself down into second, so 75 75 60 prints 75.
    static long secondHighest(long[] a) {
        long first = Long.MIN_VALUE;
        long second = Long.MIN_VALUE;
        for (int i = 0; i < a.length; i++) {
            long x = a[i];
            if (x >= first) {
                second = first;
                first = x;
            } else if (x > second) {
                second = x;
            }
        }
        return second;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            long answer = secondHighest(a);
            if (answer == Long.MIN_VALUE) out.append("NONE");
            else out.append(answer);
            out.append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    // Linear search from box 0. Stop at the FIRST match and give its position (box + 1).
    static int findTicket(long[] a, long x) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == x) {  // viz: check
                return i + 1;
            }
        }
        // Only after the loop: every box was checked and none matched.
        return -1;  // viz: missing
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            out.append(findTicket(a, x)).append('\n');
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

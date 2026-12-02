import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long s = 0;  // up to 2 * 10^17 in size: long
        for (int i = 0; i < n; i++) {
            s += a[i];  // viz: add
        }
        // Math.floorDiv rounds down, also for a negative s (plain "/" rounds towards 0).
        long lo = Math.floorDiv(s, (long) n);  // viz: floor
        long hi = -Math.floorDiv(-s, (long) n);  // viz: ceil
        System.out.println(lo + " " + hi);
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

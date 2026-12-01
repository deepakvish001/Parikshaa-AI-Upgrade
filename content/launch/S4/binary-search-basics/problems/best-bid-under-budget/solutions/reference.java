import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = in.nextInt();
            // Invariant: every price left of lo is <= x, every price right of hi is > x.
            int lo = 0, hi = n - 1;
            int best = -1;  // the costliest affordable price seen so far
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;  // viz: look
                if (a[mid] <= x) {
                    best = a[mid];  // affordable: keep it, then try to the right
                    lo = mid + 1;
                } else {
                    hi = mid - 1;  // too costly: everything from mid to the right is too costly
                }
            }
            out.append(best).append('\n');  // viz: answer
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

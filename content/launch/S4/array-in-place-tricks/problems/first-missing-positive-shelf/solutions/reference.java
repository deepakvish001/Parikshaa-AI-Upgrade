import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
        // A label that is out of range, or whose home already holds v, stays where it is.
        for (int i = 0; i < n; i++) {
            while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
                int v = a[i];
                int j = v - 1;               // compute the target index first
                a[i] = a[j]; a[j] = v;       // viz: swap
            }
        }
        // Phase 2: the first index whose label is not its home number gives the answer.
        int ans = n + 1;
        for (int i = 0; i < n; i++) {
            if (a[i] != i + 1) {
                ans = i + 1;   // viz: found
                break;
            }
        }
        System.out.println(ans);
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

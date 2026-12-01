import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int best = -1;      // length of the longest block with total exactly S; -1 = none yet
        int l = 0;          // the window is a[l..r]
        long s = 0;         // s = a[l] + ... + a[r], up to 2 * 10^14
        for (int r = 0; r < n; r++) {
            s += a[r];
            while (s > S) {   // too much: drop days from the left, but only while the total is over S
                s -= a[l];
                l++;
            }
            if (s == S && l <= r && r - l + 1 > best) {
                best = r - l + 1;   // viz: match
            }
            int size = r - l + 1;   // viz: window
        }
        System.out.println(best);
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

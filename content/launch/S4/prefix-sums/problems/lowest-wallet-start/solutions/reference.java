import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // pre is the running total a[0] + ... + a[i]. It can reach -5 * 10^13, so it is long.
        // Before day 1 it is 0, and that start counts too: the wallet holds S, and S is at least 1.
        long pre = 0;
        long low = 0;
        for (int i = 0; i < n; i++) {
            pre += a[i];  // viz: day
            if (pre < low) {
                low = pre;  // viz: low
            }
        }
        // The balance after day i is S + pre. We need S + low >= 1, so S = 1 - low.
        long s = 1 - low;
        System.out.println(s);  // viz: answer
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

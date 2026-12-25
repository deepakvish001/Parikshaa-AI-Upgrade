import java.io.*;
import java.util.*;

public class Main {
    // Return the number of stretches with smallest lo and largest hi.
    static long countStretches(int[] a, int lo, int hi) {
        int bad = -1, atLo = -1, atHi = -1;
        long total = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] < lo || a[i] > hi) bad = i;
            if (a[i] == lo) atLo = i;
            if (a[i] == hi) atHi = i;
            int ways = Math.max(0, Math.min(atLo, atHi) - bad);
            total += ways;  // viz: end
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int lo = in.nextInt();
        int hi = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countStretches(a, lo, hi));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

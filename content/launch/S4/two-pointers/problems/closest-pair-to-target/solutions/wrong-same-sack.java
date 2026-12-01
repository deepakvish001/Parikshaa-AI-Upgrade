import java.io.*;
import java.util.*;

// Mistake: loops while l <= r, so when l meets r it tries a[l] + a[l], 1 sack used twice.
// When 2 copies of the middle sack would be the closest "pair", it prints a pair that does not exist.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long bd = 4000000000L, bs = 0, bx = 0, by = 0;
        int l = 0, r = n - 1;
        while (l <= r) {
            long s = a[l] + a[r];
            long d = Math.abs(s - t);
            if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
                bd = d; bs = s; bx = a[l]; by = a[r];
            }
            if (s < t) l++;
            else r--;
        }
        System.out.println(bd + " " + bx + " " + by);
    }
}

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

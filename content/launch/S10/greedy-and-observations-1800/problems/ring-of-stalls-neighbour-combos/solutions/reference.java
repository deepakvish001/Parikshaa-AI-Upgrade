import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of combos around the ring.
    static long mostCombos(int[] a) {
        int n = a.length;
        long lo = 0, hi = Math.min(a[0], a[n - 1]);
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            long here = total(a, mid), right = total(a, mid + 1);  // viz: search
            if (right > here) lo = mid + 1;
            else hi = mid;
        }
        return total(a, lo);
    }

    static long total(int[] a, long t) {
        int n = a.length;
        long rest = a[0] - t, got = t;
        for (int i = 1; i < n; i++) {
            long cap = i == n - 1 ? a[i] - t : a[i];
            long x = Math.min(rest, cap);
            got += x;
            rest = cap - x;
        }
        return got;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(mostCombos(a));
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

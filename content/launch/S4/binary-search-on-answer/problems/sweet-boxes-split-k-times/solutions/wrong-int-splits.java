import java.io.*;
import java.util.*;

public class Main {
    // Bug: counts the splits in an int with no cap. For small sizes the count passes 2^31 - 1
    // (it reaches about 7 * 10^13), wraps around, and the check gives the wrong yes or no.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        long biggest = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            biggest = Math.max(biggest, a[i]);
        }
        long lo = 1, hi = biggest, ans = biggest;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            int need = 0;
            for (long s : a) need += (int) ((s - 1) / mid);
            if (need <= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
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

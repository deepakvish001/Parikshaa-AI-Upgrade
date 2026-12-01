import java.io.*;
import java.util.*;

public class Main {
    // Bug: adds up every x - h[i] with no cap. With B near 10^18 the first probes are near
    // 5 * 10^17, and 20 or more low sections push the sum past 2^63 - 1. It wraps to a negative
    // number, the check "need <= B" says yes, and the answer comes out far too high.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long B = in.nextLong();
        long[] h = new long[n];
        long low = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            h[i] = in.nextLong();
            low = Math.min(low, h[i]);
        }
        long lo = low, hi = low + B, ans = low;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long need = 0;
            for (long v : h) if (v < mid) need += mid - v;
            if (need <= B) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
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

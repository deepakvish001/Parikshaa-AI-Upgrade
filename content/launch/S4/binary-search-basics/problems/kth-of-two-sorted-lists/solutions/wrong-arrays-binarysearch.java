import java.io.*;
import java.util.*;

public class Main {
    // Bug: binary search on the serial v, counting the stubs <= v with Arrays.binarySearch. When v appears
    // several times, Arrays.binarySearch returns the index of any copy, not the last one, so the count is
    // too small and the search moves past the right serial.
    static int countAtMost(long[] roll, int len, long v) {
        int idx = Arrays.binarySearch(roll, 0, len, v);
        return idx >= 0 ? idx + 1 : -idx - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] A = new long[n], B = new long[m];
        for (int i = 0; i < n; i++) A[i] = in.nextLong();
        for (int i = 0; i < m; i++) B[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
            long lo = 1, hi = 1000000000L, ans = 1000000000L;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                if (countAtMost(A, a, mid) + countAtMost(B, b, mid) >= k) {
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] a = new long[n];   // joining days, non-decreasing
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long cnt = 0;   // up to n(n - 1) / 2, about 2 * 10^10: 64-bit
        for (int i = 0; i < n; i++) {
            long need = a[i] + d;   // a junior of student i joined on day need or later
            // j = the first index after i with a[j] >= need (first true; n when there is none)
            int lo = i + 1, hi = n - 1, j = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= need) { j = mid; hi = mid - 1; }
                else lo = mid + 1;
            }
            cnt += n - j;   // viz: pairs
        }
        System.out.println(cnt);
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

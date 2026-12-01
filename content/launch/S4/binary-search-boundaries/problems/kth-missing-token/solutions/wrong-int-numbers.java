import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads the account numbers and k as int. Numbers above 2^31 - 1 (up to 10^12 here)
    // do not fit, and Integer.parseInt throws a NumberFormatException.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            int lo = 0, hi = n - 1, ans = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] - mid - 1 >= k) {
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(k + ans).append('\n');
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
}

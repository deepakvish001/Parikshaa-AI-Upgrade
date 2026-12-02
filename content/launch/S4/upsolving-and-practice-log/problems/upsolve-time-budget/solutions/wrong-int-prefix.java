import java.io.*;
import java.util.*;

// Bug: keeps the prefix sums in int. Totals pass 2^31 - 1 (they reach 10^10 in the tests) and
// wrap around to negative numbers, so "pre[mid] <= b" turns true where it should be false.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        Arrays.sort(t);
        int[] pre = new int[n + 1];
        for (int k = 1; k <= n; k++) pre[k] = pre[k - 1] + t[k - 1];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long b = in.nextLong();
            int lo = 0, hi = n, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            out.append(ans).append(' ').append(pre[ans]).append('\n');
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

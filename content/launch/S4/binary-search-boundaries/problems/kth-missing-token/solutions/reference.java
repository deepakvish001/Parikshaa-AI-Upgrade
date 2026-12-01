import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Before a[i] (0-based) there are a[i] - 1 smaller positive numbers; i of them are used,
        // so miss(i) = a[i] - i - 1 of them are free. miss(i) never goes down as i grows.
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long k = in.nextLong();
            // First true of miss(i) >= k: the first used number with at least k free numbers before it.
            // If there is none, all n used numbers come before the answer: the default is n.
            int lo = 0, hi = n - 1, ans = n;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] - mid - 1 >= k) {
                    ans = mid;   // viz: first
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            // Exactly ans used numbers are smaller than the answer, so the answer is k + ans.
            out.append(k + ans).append('\n');   // viz: answer
        }
        System.out.print(out);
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

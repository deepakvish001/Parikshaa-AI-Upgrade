import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            // cnt[b] = how many codes seen so far have bit length b (b = 0 only for the code 0).
            // Two codes are a steady pair exactly when their bit lengths are equal.
            long[] cnt = new long[33];
            long ans = 0;  // up to n * (n - 1) / 2, about 2 * 10^10: needs 64 bits
            for (int i = 0; i < n; i++) {
                int x = a[i];
                int b = 32 - Integer.numberOfLeadingZeros(x);  // 0 for x = 0
                ans += cnt[b];  // viz: pair
                cnt[b]++;
            }
            out.append(ans).append('\n');  // viz: case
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

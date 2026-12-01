import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];  // 1-based: a[1..n]; every value fits in an int
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        int ans = 0;  // 0 means "no step down": the list is non-decreasing
        for (int i = 1; i < n; i++) {
            int left = a[i], right = a[i + 1];  // viz: compare
            if (left > right) {  // strictly greater: equal neighbours are fine
                ans = i;  // viz: found
                break;  // the first step down is the answer, stop looking
            }
        }
        System.out.println(ans);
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

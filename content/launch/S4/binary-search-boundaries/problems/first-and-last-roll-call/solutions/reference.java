import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = in.nextInt();
            // First true: the first index with a[mid] >= x. n means "every room is below x".
            int first = n;
            int lo = 0, hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] >= x) {
                    first = mid;  // viz: first-hit
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            if (first == n || a[first] != x) {
                out.append("-1 -1\n");  // viz: absent
                continue;
            }
            // Last true: the last index with a[mid] <= x. It exists, because a[first] == x.
            int last = -1;
            lo = 0;
            hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) {
                    last = mid;  // viz: last-hit
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            out.append(first + 1).append(' ').append(last + 1).append('\n');  // viz: found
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

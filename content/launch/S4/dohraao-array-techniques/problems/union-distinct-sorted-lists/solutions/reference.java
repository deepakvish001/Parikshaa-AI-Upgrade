import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        for (int k = 0; k < m; k++) b[k] = in.nextLong();
        // Merge the 2 sorted lists with 2 pointers. The merged order is sorted, so equal values come
        // next to each other: a value is new exactly when it differs from the last value counted.
        int i = 0, j = 0;
        long count = 0, last = 0;  // last is only read when count > 0
        while (i < n || j < m) {
            long x;
            if (j == m || (i < n && a[i] <= b[j])) {
                x = a[i];
                i++;
            } else {
                x = b[j];
                j++;
            }
            if (count > 0 && x == last) {
                continue;  // viz: same
            }
            count++;
            last = x;  // viz: new
        }
        System.out.println(count);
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

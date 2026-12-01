import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // 0-based indexes: a[0..low-1] are 0s, a[low..mid-1] are 1s, a[high+1..n-1] are 2s,
        // and a[mid..high] is not looked at yet.
        int low = 0, mid = 0, high = n - 1;
        long swaps = 0;  // only swaps that change the row: the 2 flags have different colours
        while (mid <= high) {
            if (a[mid] == 0) {
                if (a[low] != a[mid]) {
                    int t = a[low]; a[low] = a[mid]; a[mid] = t;
                    swaps++;
                }
                low++;
                mid++;  // viz: zero
            } else if (a[mid] == 1) {
                mid++;  // viz: one
            } else {
                if (a[mid] != a[high]) {
                    int t = a[mid]; a[mid] = a[high]; a[high] = t;
                    swaps++;
                }
                high--;  // viz: two
                // mid stays: the flag that came from high has not been looked at yet
            }
        }
        StringBuilder out = new StringBuilder(2 * n + 16);
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n').append(swaps).append('\n');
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

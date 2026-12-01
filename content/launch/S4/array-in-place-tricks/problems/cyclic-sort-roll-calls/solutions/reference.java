import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Desk i + 1 (index i) must end with roll i + 1, so roll r belongs at index r - 1.
        int swaps = 0;
        int i = 0;
        while (i < n) {
            int r = a[i];
            if (r != i + 1) {
                // Work out the target index first, then swap with a temp: the sheet r lands on its own desk for good.
                int j = r - 1;
                int tmp = a[i];
                a[i] = a[j];
                a[j] = tmp;
                swaps++;  // viz: swap
            } else {
                // This desk holds its own sheet: Shankar moves on.
                i++;  // viz: next
            }
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(a[k]);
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

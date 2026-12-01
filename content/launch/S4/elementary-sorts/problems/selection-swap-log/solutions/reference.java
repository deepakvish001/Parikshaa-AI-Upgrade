import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];  // 1-based: a[1..n]
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        int swaps = 0;
        // Pass i puts the smallest of a[i..n] at position i.
        for (int i = 1; i < n; i++) {
            int j = i;
            for (int k = i + 1; k <= n; k++) {
                if (a[k] < a[j]) j = k;  // strictly smaller: on equal values the first minimum stays
            }
            if (j == i) {
                continue;  // viz: skip
            }
            int t = a[i]; a[i] = a[j]; a[j] = t;  // no swap() for an int[] in Java: 3 assignments
            swaps++;
            out.append(i).append(' ').append(j).append('\n');  // viz: swap
        }
        out.append(swaps).append('\n');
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

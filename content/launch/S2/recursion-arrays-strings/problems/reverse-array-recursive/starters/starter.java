import java.io.*;
import java.util.*;

public class Main {
    // Reverse a in place, using recursion (no loop). Let j = n - 1 - i.
    // Base case: i >= j, nothing is left to swap. Otherwise swap a[i] and a[j], then call reverseFrom(a, i + 1).
    static void reverseFrom(long[] a, int i) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        reverseFrom(a, 0);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(a[k]);
        }
        System.out.println(out);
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

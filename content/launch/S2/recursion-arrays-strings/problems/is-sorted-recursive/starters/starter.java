import java.io.*;
import java.util.*;

public class Main {
    // Return the first index j >= i with a[j] > a[j + 1], or -1 if there is none. Use recursion, no loop.
    // Base case: i + 1 >= a.length (no pair left). Equal neighbours are fine.
    static int firstDrop(long[] a, int i) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            int d = firstDrop(a, 0);
            out.append(d == -1 ? "SORTED" : String.valueOf(d)).append('\n');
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

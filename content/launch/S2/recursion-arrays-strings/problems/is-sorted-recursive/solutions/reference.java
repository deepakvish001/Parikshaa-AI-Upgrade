import java.io.*;
import java.util.*;

public class Main {
    // The array is passed by reference: no copy, only the index i moves.
    static int firstDrop(long[] a, int i) {
        // Base case: fewer than two values from i on, so no pair is left to compare.
        if (i + 1 >= a.length) {
            return -1;  // viz: done
        }
        long left = a[i];
        long right = a[i + 1];  // viz: compare
        // Base case: the pair (i, i + 1) goes down. It is the first, because every earlier pair was fine.
        if (left > right) {
            return i;  // viz: drop
        }
        // Equal neighbours are fine (non-decreasing). Leap of faith: check the pairs from i + 1 on.
        return firstDrop(a, i + 1);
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
            String line = (d == -1) ? "SORTED" : String.valueOf(d);
            out.append(line).append('\n');  // viz: print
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

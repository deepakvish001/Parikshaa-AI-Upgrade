import java.io.*;
import java.util.*;

public class Main {
    // Reverse a in place. i is the left index of the next pair, j its mirror.
    // Java passes the reference to the array, so every call changes the same array.
    static void reverseFrom(long[] a, int i) {
        int j = a.length - 1 - i;
        // Base case: the indexes met (odd n) or crossed (even n). Nothing is left to swap.
        if (i >= j) {
            return;  // viz: base
        }
        long tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;  // viz: swap
        // Leap of faith: reverseFrom(a, i + 1) reverses the middle part a[i + 1 .. j - 1].
        reverseFrom(a, i + 1);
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
        out.append('\n');  // viz: print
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

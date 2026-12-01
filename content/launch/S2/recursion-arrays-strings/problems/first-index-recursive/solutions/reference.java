import java.io.*;
import java.util.*;

public class Main {
    // The array is passed by reference: no copy is made, only the index i changes.
    static int firstIndex(long[] a, int i, long x) {
        // Base case 1: we walked past the end, so x is not in the array.
        if (i == a.length) {
            return -1;  // viz: miss
        }
        long here = a[i];  // viz: look
        // Base case 2: found at i. It is the first one, because 0..i-1 were already checked.
        if (here == x) {
            return i;  // viz: found
        }
        // Leap of faith: firstIndex(a, i + 1, x) finds the first x in a[i+1..].
        return firstIndex(a, i + 1, x);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int answer = firstIndex(a, 0, x);
            out.append(answer).append('\n');  // viz: print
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

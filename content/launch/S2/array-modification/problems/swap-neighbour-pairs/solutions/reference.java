import java.io.*;
import java.util.*;

public class Main {
    // Swap boxes 0 and 1, then 2 and 3, and so on, in place. With an odd length the last box stays.
    static void swapNeighbourPairs(int[] a) {
        int n = a.length;
        for (int i = 0; i + 1 < n; i += 2) {
            int tmp = a[i];
            a[i] = a[i + 1];
            a[i + 1] = tmp;  // viz: swap
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        swapNeighbourPairs(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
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

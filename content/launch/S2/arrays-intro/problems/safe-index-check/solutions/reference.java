import java.io.*;
import java.util.*;

public class Main {
    // A real box of a has an index from 0 to a.length - 1. Check both ends.
    static boolean isValidIndex(int[] a, int k) {
        int n = a.length;
        return k >= 0 && k < n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            if (isValidIndex(a, k)) {
                out.append(a[k]).append('\n');  // viz: hit
            } else {
                out.append("INVALID\n");  // viz: miss
            }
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

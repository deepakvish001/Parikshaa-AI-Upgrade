import java.io.*;
import java.util.*;

public class Main {
    // i and j are box numbers (0-based). a points to main's boxes, so both changes reach it.
    static void swapAt(int[] a, int i, int j) {
        int temp = a[i];  // viz: keep
        a[i] = a[j];
        a[j] = temp;      // viz: swap
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int q = in.nextInt();
        while (q-- > 0) {
            int i = in.nextInt(), j = in.nextInt();
            swapAt(a, i - 1, j - 1);
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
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

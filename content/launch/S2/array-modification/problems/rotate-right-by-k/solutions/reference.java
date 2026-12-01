import java.io.*;
import java.util.*;

public class Main {
    // A new array: after k hours, the song from slot i is k slots further on (wrapping at the end).
    static int[] rotateRight(int[] a, int k) {
        int n = a.length;
        int[] b = new int[n];
        k = k % n;  // viz: reduce
        for (int i = 0; i < n; i++) {
            b[(i + k) % n] = a[i];  // viz: place
        }
        return b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] b = rotateRight(a, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(b[i]);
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

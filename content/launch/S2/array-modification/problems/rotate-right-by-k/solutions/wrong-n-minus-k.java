import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses "rotate right by k = rotate left by n - k" but forgets to reduce k first.
    // When k > n, s = n - k is negative, (i + s) % n is negative in Java, and a[...] throws.
    static int[] rotateRight(int[] a, int k) {
        int n = a.length;
        int[] b = new int[n];
        int s = n - k;
        for (int i = 0; i < n; i++) {
            b[i] = a[(i + s) % n];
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

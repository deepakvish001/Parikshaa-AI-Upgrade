import java.io.*;
import java.util.*;

public class Main {
    // Wrong: builds the rotated order in a new array and then points its own parameter a
    // at it. That changes only the method's arrow; the caller's arrow still points to the
    // old, unchanged array.
    static void rotateLeftOnce(int[] a) {
        int n = a.length;
        int[] r = new int[n];
        for (int i = 0; i + 1 < n; i++) r[i] = a[i + 1];
        r[n - 1] = a[0];
        a = r;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        rotateLeftOnce(a);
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

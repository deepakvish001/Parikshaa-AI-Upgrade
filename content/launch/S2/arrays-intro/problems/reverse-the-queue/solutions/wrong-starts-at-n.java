import java.io.*;
import java.util.*;

public class Main {
    // Wrong: starts the reverse loop at i = n. There is no box n, so a[n] throws
    // ArrayIndexOutOfBoundsException on the very first step.
    static int[] reverseQueue(int[] a) {
        int n = a.length;
        int[] r = new int[n];
        int j = 0;
        for (int i = n; i >= 1; i--) {
            r[j] = a[i];
            j++;
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] r = reverseQueue(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(r[i]);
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

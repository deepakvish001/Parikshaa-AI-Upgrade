import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // a[i] = the seat the student in seat i moves to. After pass 1, a[i] holds
        // old + new * n, up to (n - 1) + (n - 1) * n, about 10^10: it needs long.
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Pass 1: a[i] is still old when we reach i; a[a[i]] may be changed, so read it with % n.
        for (int i = 0; i < n; i++) {
            a[i] += (a[(int) a[i]] % n) * n;   // viz: add
        }
        // Pass 2: keep only the new value.
        for (int i = 0; i < n; i++) {
            a[i] /= n;   // viz: split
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

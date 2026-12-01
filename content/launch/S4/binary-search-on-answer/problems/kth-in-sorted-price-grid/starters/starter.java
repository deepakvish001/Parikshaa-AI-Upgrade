import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] s = new long[n], d = new long[n];   // s[i]: base price of row i, d[i]: price of 1 extra night
        for (int i = 0; i < n; i++) {
            s[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        // TODO: print the k-th smallest of the n * n prices s[i] + j * d[i] (j = 0 .. n - 1)
        System.out.println(0);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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

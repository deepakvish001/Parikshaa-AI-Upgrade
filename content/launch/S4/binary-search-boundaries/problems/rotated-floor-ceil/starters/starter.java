import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];   // the weights in the order of the stand: a sorted list, turned at 1 point
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // TODO: prepare what you need from a here
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            long fl = 0, ce = 0;   // TODO: the heaviest weight <= x and the lightest weight >= x, or -1
            out.append(fl).append(' ').append(ce).append('\n');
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

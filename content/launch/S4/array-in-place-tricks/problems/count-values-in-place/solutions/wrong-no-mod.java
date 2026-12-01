import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses a[i] - 1 as the cell of the ward without % n. Once a cell has some n added,
    // a later trip at that position points past the end of the array: an exception.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) a[(int) (a[i] - 1)] += n;
        StringBuilder out = new StringBuilder();
        for (int v = 0; v < n; v++) {
            if (v > 0) out.append(' ');
            out.append((a[v] - 1) / n);
        }
        System.out.println(out);
    }
}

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

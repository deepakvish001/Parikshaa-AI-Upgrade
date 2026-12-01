import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[2 * n], b = new long[2 * n];
        for (int i = 0; i < 2 * n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        // Send everyone to centre B first. Moving student i to A then changes the total by d[i] = a[i] - b[i].
        long total = 0;
        long[] d = new long[2 * n];
        for (int i = 0; i < 2 * n; i++) {
            total += b[i];
            d[i] = a[i] - b[i];   // viz: diff
        }
        // Exactly n students must move to A: move the n with the smallest d (the biggest savings).
        Arrays.sort(d);
        for (int k = 0; k < n; k++) {
            total += d[k];   // viz: move
        }
        System.out.println(total);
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

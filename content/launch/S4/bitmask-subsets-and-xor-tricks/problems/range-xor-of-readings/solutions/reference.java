import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];  // readings a[1..n]; a[0] is unused
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        // px[i] = a[1] ^ a[2] ^ ... ^ a[i], and px[0] = 0 (the XOR of no readings).
        int[] px = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            px[i] = px[i - 1] ^ a[i];  // viz: build
        }
        int total = px[n];
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            // px[l - 1] holds readings 1 .. l - 1; XOR cancels them out of px[r].
            int inside = px[r] ^ px[l - 1];
            int rest = total ^ inside;  // viz: ask
            out.append(inside).append(' ').append(rest).append('\n');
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

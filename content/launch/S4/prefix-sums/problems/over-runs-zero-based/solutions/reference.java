import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        // runs[0..n-1]: over 0 is the first over, exactly as the app stores it.
        int[] runs = new int[n];
        for (int i = 0; i < n; i++) runs[i] = in.nextInt();
        // pre[k] = runs of the first k overs, that is overs 0..k-1; pre[0] = 0.
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] + runs[i];   // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            // overs l..r = the first r + 1 overs minus the first l overs
            long total = pre[r + 1] - pre[l];
            out.append(total).append('\n');   // viz: answer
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

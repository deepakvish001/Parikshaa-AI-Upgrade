import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        // Encode each parcel as weight * M + position in 1 long. Sorting the longs sorts by weight,
        // and on equal weight by position. weight * M stays below 10^9 * 200001, about 2 * 10^14.
        final long M = 200001;
        long[] code = new long[n];
        for (int i = 0; i < n; i++) code[i] = in.nextLong() * M + (i + 1);
        Arrays.sort(code);
        boolean[] take = new boolean[n + 1];   // take[p]: does parcel p go on the van?
        for (int j = 0; j < k; j++) {
            int p = (int) (code[j] % M);
            take[p] = true;   // viz: pick
        }
        // Walk the shelf from position 1 to n, so the positions come out in increasing order.
        StringBuilder out = new StringBuilder();
        for (int p = 1; p <= n; p++) {
            if (take[p]) {
                if (out.length() > 0) out.append(' ');
                out.append(p);   // viz: emit
            }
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

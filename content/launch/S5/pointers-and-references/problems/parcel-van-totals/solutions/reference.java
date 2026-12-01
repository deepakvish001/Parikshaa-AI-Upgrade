import java.io.*;
import java.util.*;

public class Main {
    // Walk one train from its first van until 0 (null): count the vans and add their loads.
    // The total can reach 3 * 10^13, far above 2^31 - 1, so it is a long.
    static long[] trainTotals(int head, long[] w, int[] nxt) {
        int count = 0;
        long total = 0;  // viz: start
        int cur = head;
        while (cur != 0) {
            count++;
            total += w[cur];  // viz: add
            cur = nxt[cur];
        }
        return new long[] {count, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        // Index 0 is the null van; real vans are 1..n.
        long[] w = new long[n + 1];
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < k; q++) {
            long[] res = trainTotals(in.nextInt(), w, nxt);
            out.append(res[0]).append(' ').append(res[1]).append('\n');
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

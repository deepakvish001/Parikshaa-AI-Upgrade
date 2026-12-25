import java.io.*;
import java.util.*;

public class Main {
    // Return the crates 1..n in ring order with exactly k odd-sum pairs, or an empty array.
    static int[] beepRing(int n, int k) {
        if (k % 2 != 0 || k < 2 || k > 2 * (n / 2)) return new int[0];
        int[] order = new int[n];
        int at = 0;
        for (int x = 1; x <= k - 2; x++) order[at++] = x;  // viz: mix
        for (int x = k - 1; x <= n; x += 2) order[at++] = x;  // viz: odd
        for (int x = k; x <= n; x += 2) order[at++] = x;  // viz: even
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] order = beepRing(n, k);
            if (order.length == 0) out.append(-1);
            for (int i = 0; i < order.length; i++) {
                if (i > 0) out.append(' ');
                out.append(order[i]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

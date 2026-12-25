import java.io.*;
import java.util.*;

public class Main {
    static long bestBanner(int[] h) {
        int n = h.length;
        int[] before = new int[n], after = new int[n];
        long[] order = new long[n];
        for (int i = 0; i < n; i++) {
            before[i] = i - 1;
            after[i] = i + 1;
            order[i] = (long) h[i] * 1000000 + i;
        }
        Arrays.sort(order);
        long best = 0;
        for (int k = n - 1; k >= 0; k--) {
            int j = (int) (order[k] % 1000000);
            int a = before[j], c = after[j];
            int aa = a >= 0 ? before[a] : -1;
            int cc = c < n ? after[c] : n;
            int first = c - aa - 1, second = cc - a - 1;
            if (first >= 2) best = Math.max(best, (long) first * h[j]);
            if (second >= 2) best = Math.max(best, (long) second * h[j]);
            if (a >= 0) after[a] = c;  // viz: drop
            if (c < n) before[c] = a;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(bestBanner(h));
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

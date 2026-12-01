import java.io.*;
import java.util.*;

public class Main {
    static int bestTrade(int[] p, int k) {
        int n = p.length;
        int[] dq = new int[n];
        int head = 0, tail = 0;
        int best = Integer.MIN_VALUE;
        for (int j = 1; j < n; j++) {
            int i = j - 1;
            while (tail > head && p[dq[tail - 1]] >= p[i]) tail--;
            dq[tail++] = i;
            // BUG: keeps day j - k - 1 too, so the khoya may wait k + 1 days
            while (dq[head] < j - k - 1) head++;
            int profit = p[j] - p[dq[head]];
            if (profit > best) best = profit;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] p = new int[n];
            for (int x = 0; x < n; x++) p[x] = in.nextInt();
            out.append(bestTrade(p, k)).append('\n');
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

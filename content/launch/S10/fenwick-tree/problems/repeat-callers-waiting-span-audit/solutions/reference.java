import java.io.*;
import java.util.*;

public class Main {
    // log: the n house numbers. asks[k] = {l, r}, positions from 1. Return the answers.
    static long[] waitingSpan(int n, int[] log, int[][] asks) {
        int[] head = new int[n + 1], next = new int[asks.length];
        Arrays.fill(head, -1);
        for (int k = 0; k < asks.length; k++) {
            next[k] = head[asks[k][1]];
            head[asks[k][1]] = k;
        }
        long[] tree = new long[n + 1], answer = new long[asks.length];
        int[] seen = new int[100001];
        long total = 0;
        for (int i = 1; i <= n; i++) {
            int house = log[i - 1], p = seen[house];
            if (p > 0) {
                int gap = i - p;
                total += gap;  // viz: gap
                for (int j = p; j <= n; j += j & -j) tree[j] += gap;
            }
            seen[house] = i;
            for (int k = head[i]; k >= 0; k = next[k]) {
                long before = 0;
                for (int j = asks[k][0] - 1; j > 0; j &= j - 1) before += tree[j];
                answer[k] = total - before;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] log = new int[n];
        for (int i = 0; i < n; i++) log[i] = in.nextInt();
        int[][] asks = new int[q][2];
        for (int k = 0; k < q; k++) {
            asks[k][0] = in.nextInt();
            asks[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : waitingSpan(n, log, asks)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

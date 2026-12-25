import java.io.*;
import java.util.*;

public class Main {
    static int heaviestLoad(int c, int[] p, int[] w) {
        int n = p.length, words = c / 64 + 1;
        int[] head = new int[n + 1], next = new int[n + 1], size = new int[n + 1];
        for (int board = n; board >= 1; board--) {
            next[board] = head[p[board - 1]];
            head[p[board - 1]] = board;
            size[board] += 1;
            size[p[board - 1]] += size[board];
        }
        int[] order = new int[n], todo = new int[2 * n + 2];
        int top = 0, filled = 0;
        if (head[0] != 0) todo[top++] = head[0];
        while (top > 0) {
            int board = todo[--top];
            order[filled++] = board;
            if (next[board] != 0) todo[top++] = next[board];
            if (head[board] != 0) todo[top++] = head[board];
        }
        long[][] reach = new long[n + 1][];
        reach[0] = new long[words];
        reach[0][0] = 1L;
        for (int place = 0; place < n; place++) {
            int board = order[place], s = w[board - 1], q = s / 64, r = s % 64;
            long[] totals = reach[place];
            reach[place] = null;
            if (reach[place + 1] == null) reach[place + 1] = new long[words];
            int end = place + size[board];
            if (reach[end] == null) reach[end] = new long[words];
            if (totals == null) continue;
            for (int k = q; k < words; k++) {
                long v = totals[k - q] << r;
                if (r > 0 && k > q) v |= totals[k - q - 1] >>> (64 - r);
                reach[place + 1][k] |= v;  // viz: board
            }
            for (int k = 0; k < words; k++) reach[end][k] |= totals[k];
        }
        int best = c;
        while ((reach[n][best / 64] >>> (best % 64) & 1) == 0) best--;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt();
        int[] p = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(heaviestLoad(c, p, w));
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

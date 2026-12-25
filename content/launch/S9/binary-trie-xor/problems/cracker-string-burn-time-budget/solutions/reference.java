import java.io.*;
import java.util.*;

public class Main {
    static int[] child = new int[4200200];
    static int[] alive = new int[2100100];
    static int used = 1;

    static void change(int value, int step) {
        int node = 0;
        for (int b = 19; b >= 0; b--) {
            int slot = 2 * node + ((value >> b) & 1);
            if (child[slot] == 0) child[slot] = used++;
            node = child[slot];
            alive[node] += step;
        }
    }

    static int bestShow(int n, int T, int[] c, int[] t) {
        int[] pre = new int[n + 1];
        int[] spent = new int[n + 1];
        change(0, 1);
        int left = 0, best = -1;
        for (int end = 1; end <= n; end++) {
            pre[end] = pre[end - 1] ^ c[end - 1];
            spent[end] = spent[end - 1] + t[end - 1];
            while (left < end && spent[end] - spent[left] > T) {
                change(pre[left], -1);  // viz: drop
                left++;
            }
            if (left < end) {
                int node = 0, found = 0;
                for (int b = 19; b >= 0; b--) {
                    int bit = 1 - ((pre[end] >> b) & 1);
                    int nxt = child[2 * node + bit];
                    if (nxt != 0 && alive[nxt] > 0) {
                        found |= 1 << b;
                        node = nxt;
                    } else {
                        node = child[2 * node + 1 - bit];
                    }
                }
                best = Math.max(best, found);  // viz: ask
            }
            change(pre[end], 1);  // viz: add
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int T = in.nextInt();
        int[] c = new int[n];
        int[] t = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(bestShow(n, T, c, t));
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

import java.io.*;
import java.util.*;

public class Main {
    static int[][] tree;

    static int below(int[] a, int value) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int fits(int v, int x, int y) {
        return below(tree[v], y + 1) - below(tree[v], x);
    }

    // asks[j] is {e, k, x, y} with the locked start e. Return the answers in order.
    static int[] kthBooks(int[] pages, int[][] asks) {
        int n = pages.length, size = 1;
        while (size < n) size *= 2;
        tree = new int[2 * size][0];
        for (int i = 0; i < n; i++) tree[size + i] = new int[] {pages[i]};
        for (int v = size - 1; v > 0; v--) {
            int[] a = tree[2 * v], b = tree[2 * v + 1], c = new int[a.length + b.length];
            for (int i = 0, j = 0, t = 0; t < c.length; t++) c[t] = j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++];
            tree[v] = c;
        }
        int last = 0;
        int[] out = new int[asks.length];
        for (int t = 0; t < asks.length; t++) {
            int k = asks[t][1], x = asks[t][2], y = asks[t][3];
            int node = (asks[t][0] ^ last) - 1 + size, answer = -1;
            while (true) {
                while (node % 2 == 0) node /= 2;
                int fit = fits(node, x, y);
                if (fit >= k) {
                    while (node < size) {
                        node *= 2;
                        fit = fits(node, x, y);
                        if (fit < k) {
                            k -= fit;  // viz: right
                            node++;
                        }
                    }
                    answer = node - size + 1;
                    break;
                }
                k -= fit;  // viz: skip
                node++;
                if ((node & (node - 1)) == 0) break;
            }
            out[t] = answer;  // viz: say
            last = Math.max(answer, 0);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] pages = new int[n];
        for (int i = 0; i < n; i++) pages[i] = in.nextInt();
        int[][] asks = new int[q][4];
        for (int[] a : asks) for (int j = 0; j < 4; j++) a[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int r : kthBooks(pages, asks)) sb.append(r).append('\n');
        System.out.print(sb);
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

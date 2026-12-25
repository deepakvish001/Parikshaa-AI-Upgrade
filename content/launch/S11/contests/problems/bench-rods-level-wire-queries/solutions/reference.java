import java.io.*;
import java.util.*;

public class Main {
    // Return {number of wires, sum of lengths} for each question.
    static long[][] wireQueries(int[] h, int[][] asks) {
        int n = h.length, size = 1;
        while (size < n) size *= 2;
        int[][] lefts = new int[2 * size][];
        int[][] lens = new int[2 * size][];
        long[][] sums = new long[2 * size][];
        int[] st = new int[n];
        int[] found = new int[n];
        int top = 0;
        for (int j = 0; j < size; j++) {
            int c = 0;
            if (j < n) {
                while (top > 0 && h[st[top - 1]] < h[j]) found[c++] = st[--top];
                if (top > 0) {
                    found[c++] = st[top - 1];
                    if (h[st[top - 1]] == h[j]) top--;
                }
                st[top++] = j;  // viz: push
            }
            lefts[size + j] = new int[c];
            lens[size + j] = new int[c];
            for (int i = 0; i < c; i++) {
                lefts[size + j][i] = found[c - 1 - i];
                lens[size + j][i] = j - found[c - 1 - i];
            }
        }
        for (int v = 2 * size - 1; v > 0; v--) {
            if (v < size) {
                int a = lefts[2 * v].length, b = lefts[2 * v + 1].length;
                lefts[v] = new int[a + b];
                lens[v] = new int[a + b];
                for (int k = 0, i = 0, j = 0; k < a + b; k++) {
                    if (j >= b || (i < a && lefts[2 * v][i] <= lefts[2 * v + 1][j])) {
                        lefts[v][k] = lefts[2 * v][i];
                        lens[v][k] = lens[2 * v][i++];
                    } else {
                        lefts[v][k] = lefts[2 * v + 1][j];
                        lens[v][k] = lens[2 * v + 1][j++];
                    }
                }
            }
            sums[v] = new long[lefts[v].length + 1];
            for (int i = 0; i < lefts[v].length; i++) sums[v][i + 1] = sums[v][i] + lens[v][i];
        }
        long[][] result = new long[asks.length][2];
        long last = 0;
        for (int k = 0; k < asks.length; k++) {
            int l = (int) ((asks[k][0] + last) % n), r = (int) ((asks[k][1] + last) % n);
            if (l > r) {
                int t = l;
                l = r;
                r = t;
            }
            long wires = 0, total = 0;
            for (int a = l + size, b = r + size + 1; a < b; a >>= 1, b >>= 1) {
                for (int side = 0; side < 2; side++) {
                    int v;
                    if (side == 0 && (a & 1) == 1) v = a++;
                    else if (side == 1 && (b & 1) == 1) v = --b;
                    else continue;
                    int lo = 0, hi = lefts[v].length;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2;
                        if (lefts[v][mid] < l) lo = mid + 1;
                        else hi = mid;
                    }
                    wires += lefts[v].length - lo;
                    total += sums[v][lefts[v].length] - sums[v][lo];
                }
            }
            result[k][0] = wires;
            result[k][1] = total;
            last = total;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[][] asks = new int[q][2];
        for (int i = 0; i < q; i++) {
            asks[i][0] = in.nextInt();
            asks[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] row : wireQueries(h, asks)) out.append(row[0]).append(' ').append(row[1]).append('\n');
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

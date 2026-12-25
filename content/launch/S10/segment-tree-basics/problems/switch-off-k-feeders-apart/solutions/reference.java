import java.io.*;
import java.util.*;

public class Main {
    static final long LOW = -1000000000000000000L;
    // t[node][firstOff * 8 + lastOff * 4 + count]
    static long[][] tree;

    static void leaf(int node, long x) {
        Arrays.fill(tree[node], LOW);
        tree[node][0] = 0;
        tree[node][13] = x;
    }

    static void pull(int node) {
        long[] left = tree[2 * node], right = tree[2 * node + 1], res = tree[node];
        Arrays.fill(res, LOW);
        for (int a = 0; a < 16; a += 8)
            for (int i = 0; i < 4; i++) {
                long open = left[a + i], either = Math.max(open, left[a + 4 + i]);
                for (int j = 0; i + j < 4; j++)
                    for (int d = 0; d < 8; d += 4) {
                        long v = Math.max(either + right[d + j], open + right[8 + d + j]);
                        res[a + d + i + j] = Math.max(res[a + d + i + j], v);
                    }
            }
    }

    // events[j] = {1, i, x, 0} load of feeder i becomes x, {2, l, r, k} question.
    static List<Long> bestRelief(int[] load, int[][] events) {
        int n = load.length, size = 1;
        while (size < n) size *= 2;
        tree = new long[2 * size][16];
        for (int i = 0; i < size; i++) leaf(size + i, i < n ? load[i] : 0);
        for (int node = size - 1; node > 0; node--) pull(node);
        List<Long> answers = new ArrayList<>();
        int[] first = new int[64], last = new int[64];
        for (int[] e : events) {
            int a = e[1], b = e[2], k = e[3];
            if (e[0] == 1) {
                int node = size + a - 1;
                leaf(node, b);
                for (node /= 2; node > 0; node /= 2) pull(node);
                continue;
            }
            int f = 0, g = 0;
            for (int lo = a - 1 + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[f++] = lo++;
                if ((hi & 1) == 1) last[g++] = --hi;
            }
            while (g > 0) first[f++] = last[--g];
            long[] open = {0, LOW, LOW, LOW}, taken = {LOW, LOW, LOW, LOW};
            for (int x = 0; x < f; x++) {
                long[] block = tree[first[x]];
                long[] nextOpen = {LOW, LOW, LOW, LOW}, nextTaken = {LOW, LOW, LOW, LOW};
                for (int i = 0; i <= k; i++) {
                    long either = Math.max(open[i], taken[i]);
                    for (int j = 0; i + j <= k; j++) {
                        long v = Math.max(either + block[j], open[i] + block[8 + j]);
                        long w = Math.max(either + block[4 + j], open[i] + block[12 + j]);
                        nextOpen[i + j] = Math.max(nextOpen[i + j], v);
                        nextTaken[i + j] = Math.max(nextTaken[i + j], w);
                    }
                }
                open = nextOpen;
                taken = nextTaken;  // viz: block
            }
            long best = Math.max(open[k], taken[k]);
            answers.add(best >= 0 ? best : -1);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] load = new int[n];
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events) for (int j = 0; j < 4; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : bestRelief(load, events)) out.append(x).append('\n');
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

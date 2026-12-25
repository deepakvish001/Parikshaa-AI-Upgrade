import java.io.*;
import java.util.*;

public class Main {
    static long[] lefts, rights;

    static int firstRight(int a, int z, long x) {
        while (a < z) {
            int m = (a + z) / 2;
            if (rights[m] > x) z = m;
            else a = m + 1;
        }
        return a;
    }

    static int firstLeft(int a, int z, long x) {
        while (a < z) {
            int m = (a + z) / 2;
            if (lefts[m] >= x) z = m;
            else a = m + 1;
        }
        return a;
    }

    static int[] pullBlocks(int[] level, long[] left, long[] right, int[] orders) {
        int n = level.length;
        Integer[] sorted = new Integer[n];
        for (int i = 0; i < n; i++) sorted[i] = i;
        Arrays.sort(sorted, (a, b) -> level[a] != level[b] ? Integer.compare(level[a], level[b]) : Long.compare(left[a], left[b]));
        int[] order = new int[n];
        lefts = new long[n];
        rights = new long[n];
        for (int k = 0; k < n; k++) {
            order[k] = sorted[k];
            lefts[k] = left[order[k]];
            rights[k] = right[order[k]];
        }
        int[] start = new int[n + 3];
        for (int h : level) start[h + 1]++;
        for (int h = 1; h < n + 3; h++) start[h] += start[h - 1];
        int[] low = new int[n], high = new int[n], from = new int[n], to = new int[n];
        for (int i = 0; i < n; i++) {
            int h = level[i];
            high[i] = -1;
            if (h > 1) {
                low[i] = firstRight(start[h - 1], start[h], left[i]);
                high[i] = firstLeft(start[h - 1], start[h], right[i]) - 1;
            }
            from[i] = firstRight(start[h + 1], start[h + 2], left[i]);
            to[i] = firstLeft(start[h + 1], start[h + 2], right[i]);
        }
        boolean[] gone = new boolean[n];
        int[] stack = new int[n + 1];
        int[] answers = new int[orders.length];
        for (int t = 0; t < orders.length; t++) {
            int b = orders[t];
            int total = -1;
            if (!gone[b - 1]) {
                gone[b - 1] = true;
                int top = 0;
                stack[top++] = b - 1;
                total = 0;
                while (top > 0) {
                    int x = stack[--top];
                    for (int k = from[x]; k < to[x]; k++) {
                        int i = order[k];
                        if (gone[i]) continue;
                        int a = low[i], z = high[i];
                        while (a <= z && gone[order[a]]) a++;
                        while (a <= z && gone[order[z]]) z--;
                        low[i] = a;
                        high[i] = z;
                        long middle = left[i] + right[i];
                        if (a > z || middle < 2 * Math.max(left[i], lefts[a]) || middle > 2 * Math.min(right[i], rights[z])) {  // viz: check
                            gone[i] = true;
                            stack[top++] = i;
                            total++;
                        }
                    }
                }
            }
            answers[t] = total;  // viz: order
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] level = new int[n], orders = new int[q];
        long[] left = new long[n], right = new long[n];
        for (int i = 0; i < n; i++) {
            level[i] = in.nextInt();
            left[i] = in.nextLong();
            right[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) orders[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int value : pullBlocks(level, left, right, orders)) out.append(value).append('\n');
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

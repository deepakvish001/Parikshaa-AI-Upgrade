import java.io.*;
import java.util.*;

public class Main {
    // Holds steps at 0..n-1; a node keeps the sum of its steps and the smallest prefix sum in it.
    static class Tree {
        int size = 1;
        final long[] total, least;

        Tree(long[] steps) {
            while (size < steps.length) size *= 2;
            total = new long[2 * size];
            System.arraycopy(steps, 0, total, size, steps.length);
            least = total.clone();
            for (int x = size - 1; x > 0; x--) pull(x);
        }

        void pull(int x) {
            total[x] = total[2 * x] + total[2 * x + 1];
            least[x] = Math.min(least[2 * x], total[2 * x] + least[2 * x + 1]);
        }

        void add(int at, long by) {
            int x = size + at;
            total[x] += by;
            least[x] += by;
            for (x /= 2; x > 0; x /= 2) pull(x);
        }

        long minUpTo(int at) {  // smallest prefix sum that ends at 0..at
            int x = size + at;
            long best = total[x];
            for (; x > 1; x /= 2) {
                if (x % 2 == 1) best = Math.min(least[x - 1], total[x - 1] + best);
            }
            return best;
        }

        long minFrom(int at) {  // smallest prefix sum that ends at 'at' or later
            int x = size + at;
            long before = 0, run = total[x], best = run;
            for (; x > 1; x /= 2) {
                if (x % 2 == 1) {
                    before += total[x - 1];
                } else {
                    best = Math.min(best, run + least[x + 1]);
                    run += total[x + 1];
                }
            }
            return before + total[size + at];
        }
    }

    // a[i], u[i] and p[i] belong to day i + 1. Return the largest income.
    static long bestIncome(int n, int D, int[] a, int[] u, int[] p) {
        long[] ends = new long[n], starts = new long[n], order = new long[n];
        for (int i = 0; i < n; i++) {
            ends[i] = a[i];
            if (i > D) starts[i] = -a[i - D - 1];
            order[i] = -(long) p[i] * 100000L + i;
        }
        Tree endTree = new Tree(ends), startTree = new Tree(starts);  // A[r] - S[r] and S[l-1] - A[l-D-1]
        Arrays.sort(order);
        long income = 0;
        for (long key : order) {
            int day = (int) Math.floorMod(key, 100000L);
            long room = endTree.minFrom(day) + startTree.minUpTo(day);
            long sold = Math.min(u[day], room);
            income += sold * p[day];  // viz: day
            if (sold == 0) continue;
            endTree.add(day, -sold);
            if (day + 1 < n) startTree.add(day + 1, sold);
        }
        return income;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), D = in.nextInt();
        int[][] rows = new int[3][n];
        for (int[] row : rows) for (int i = 0; i < n; i++) row[i] = in.nextInt();
        System.out.println(bestIncome(n, D, rows[0], rows[1], rows[2]));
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

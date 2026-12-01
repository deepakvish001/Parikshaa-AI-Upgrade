import java.io.*;
import java.util.*;

public class Main {
    // Helpers from the weakest up. Before a helper chooses, every chore he is strong enough for
    // goes into a max-heap of pay; he takes the best-paying one. Stronger helpers can still do
    // every chore left in the heap, so nothing is lost by waiting.
    // Adds up the pay in int: with 4 * 10^4 chores near 10^5 the total passes 2147483647.
    static long bestPay(int[] r, int[] p, int[] s) {
        int n = r.length;
        long[] chores = new long[n];  // need * 2^20 + pay, so one sort orders by need
        for (int i = 0; i < n; i++) chores[i] = ((long) r[i] << 20) | p[i];
        Arrays.sort(chores);
        int[] helpers = s.clone();
        Arrays.sort(helpers);
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        int total = 0;
        int i = 0;
        for (int strength : helpers) {
            while (i < n && (chores[i] >> 20) <= strength) {
                heap.add((int) (chores[i] & ((1 << 20) - 1)));
                i++;
            }
            if (!heap.isEmpty()) {
                int got = heap.poll();
                total += got;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] r = new int[n], p = new int[n], s = new int[m];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        for (int j = 0; j < m; j++) s[j] = in.nextInt();
        System.out.println(bestPay(r, p, s));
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

import java.io.*;
import java.util.*;

public class Main {
    // WRONG: keeps the total of runs in an int. With thousands of big batters in the squad it passes
    // 2147483647 and wraps around (the product is long, but it is made from a wrong total).
    // Try every player as the LEAST fit member of the squad. Going from the fittest player down,
    // everyone seen so far is at least as fit, so the best squad is the (up to) k largest runs among them.
    // A min-heap of size k keeps those runs: its top is the weakest one, the first to leave.
    static long strongestSquad(long[] runs, long[] fit, int k) {
        int n = runs.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Long.compare(fit[b], fit[a]));
        PriorityQueue<Long> heap = new PriorityQueue<>();
        int total = 0;
        long best = 0;
        for (int i : order) {
            heap.add(runs[i]);
            total += (int) runs[i];
            if (heap.size() > k) {
                total -= (int) (long) heap.poll();
            }
            best = Math.max(best, (long) total * fit[i]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int k = in.nextInt();
            long[] runs = new long[n];
            long[] fit = new long[n];
            for (int i = 0; i < n; i++) {
                runs[i] = in.nextLong();
                fit[i] = in.nextLong();
            }
            out.append(strongestSquad(runs, fit, k)).append('\n');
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

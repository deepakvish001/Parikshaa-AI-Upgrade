import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right method, but rent and the arrival day are ints, so rent * a is computed
    // in int before it is stored in a long. 10^6 * 10^9 wraps around, and the cost is garbage.
    static long leastCost(int[] arrive, int[] fee, int k, int rent) {
        int n = arrive.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(arrive[x], arrive[y]));
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        long total = 0, best = -1;
        for (int i : order) {
            heap.add(fee[i]);
            total += fee[i];
            if (heap.size() > k) total -= heap.poll();
            if (heap.size() == k) {
                long cost = rent * arrive[i] + total;
                if (best < 0 || cost < best) best = cost;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt(), rent = in.nextInt();
            int[] arrive = new int[n], fee = new int[n];
            for (int i = 0; i < n; i++) {
                arrive[i] = in.nextInt();
                fee[i] = in.nextInt();
            }
            out.append(leastCost(arrive, fee, k, rent)).append('\n');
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

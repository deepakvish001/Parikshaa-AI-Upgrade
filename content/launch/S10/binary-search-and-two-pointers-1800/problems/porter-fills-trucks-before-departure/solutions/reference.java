import java.io.*;
import java.util.*;

public class Main {
    static int fullTrucks(int[][] order, int x) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        long clock = 0;
        for (int[] truck : order) {
            int trips = (truck[1] - 1) / x + 1;
            clock += trips;
            heap.add(trips);
            if (clock > truck[0]) {  // viz: truck
                clock -= heap.poll();
            }
        }
        return heap.size();
    }

    // w[i] sacks for truck i, which leaves at minute d[i]. Return the size or -1.
    static int smallestBasket(int n, int k, int[] w, int[] d) {
        int[][] order = new int[n][];
        int lo = 1, hi = 1;
        for (int i = 0; i < n; i++) {
            order[i] = new int[] {d[i], w[i]};
            hi = Math.max(hi, w[i]);
        }
        Arrays.sort(order, (p, q) -> Integer.compare(p[0], q[0]));
        if (fullTrucks(order, hi) < k) return -1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (fullTrucks(order, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] w = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(smallestBasket(n, k, w, d));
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

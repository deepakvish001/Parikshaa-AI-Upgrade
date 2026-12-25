import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest possible largest fine after at most k waivers.
    static long smallestWorstFine(int k, int[] t, int[] d, int[] w) {
        int n = t.length;
        long sum = 0, rate = 0;
        for (int i = 0; i < n; i++) {
            sum += t[i];
            rate = Math.max(rate, w[i]);
        }
        long low = 0, high = rate * sum;
        long[] order = new long[n];
        while (low < high) {
            long mid = (low + high) / 2;
            for (int i = 0; i < n; i++) {
                long last = Math.min(d[i] + mid / w[i], 1L << 40);
                order[i] = last * 16384 + t[i];
            }
            Arrays.sort(order);
            PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
            long busy = 0;
            int used = 0;
            for (long f : order) {
                int need = (int) (f % 16384);
                busy += need;
                heap.add(need);
                if (busy > f / 16384) {
                    busy -= heap.poll();
                    used++;
                }
            }
            if (used <= k) {
                high = mid;  // viz: ok
            } else {
                low = mid + 1;  // viz: no
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n], d = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(smallestWorstFine(k, t, d, w));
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

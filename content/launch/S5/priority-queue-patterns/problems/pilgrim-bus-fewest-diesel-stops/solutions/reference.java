import java.io.*;
import java.util.*;

public class Main {
    // reach = the farthest km the bus can get to with the diesel taken so far.
    // Every pump the bus has passed goes into a max-heap. When the bus cannot reach the destination,
    // it "goes back in time" and takes the biggest pump it has passed.
    static int fewestStops(long dist, long fuel, long[] xs, long[] gs) {
        long reach = fuel;
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());
        int stops = 0;
        int i = 0;
        while (reach < dist) {
            while (i < xs.length && xs[i] <= reach) {
                heap.add(gs[i]);  // viz: pass
                i++;
            }
            if (heap.isEmpty()) return -1;
            reach += heap.poll();
            stops++;  // viz: refuel
        }
        return stops;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long dist = in.nextLong();
            long fuel = in.nextLong();
            long[] xs = new long[n];
            long[] gs = new long[n];
            for (int i = 0; i < n; i++) {
                xs[i] = in.nextLong();
                gs[i] = in.nextLong();
            }
            out.append(fewestStops(dist, fuel, xs, gs)).append('\n');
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

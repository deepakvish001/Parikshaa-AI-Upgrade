import java.io.*;
import java.util.*;

public class Main {
    static long cheapestTrip(int n, int D, int[] a, int[] b, int[] f) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int i = 0; i < a.length; i++) {
            near.get(a[i]).add(new int[] {b[i], f[i]});
            near.get(b[i]).add(new int[] {a[i], f[i]});
        }
        long[] best = new long[2 * n + 2];
        Arrays.fill(best, Long.MAX_VALUE);
        best[2] = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {0, 2});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long cost = top[0];
            int state = (int) top[1];
            if (cost > best[state]) continue;
            int stop = state / 2, odd = state % 2;  // viz: pop
            if (stop == n) return cost;
            for (int[] ride : near.get(stop)) {
                long price = cost + (odd == 1 ? Math.max(0, ride[1] - D) : ride[1]);
                int nxt = 2 * ride[0] + 1 - odd;
                if (price < best[nxt]) {
                    best[nxt] = price;
                    heap.add(new long[] {price, nxt});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), D = in.nextInt();
        int[] a = new int[m], b = new int[m], f = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            f[i] = in.nextInt();
        }
        System.out.println(cheapestTrip(n, D, a, b, f));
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

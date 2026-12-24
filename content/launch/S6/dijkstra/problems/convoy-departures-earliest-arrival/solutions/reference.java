import java.io.*;
import java.util.*;

public class Main {
    // Each highway is {u, v, t, f, p}. Return the earliest minute at city n, or -1.
    static long earliestArrival(int n, int[][] highways) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : highways) graph.get(r[0]).add(r);
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        best[1] = 0;
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long now = top[0];
            int u = (int) top[1];
            if (now > best[u]) continue;
            for (int[] r : graph.get(u)) {
                int v = r[1];
                long t = r[2], f = r[3], p = r[4];
                long leave = now <= f ? f : f + (now - f + p - 1) / p * p;
                long arrive = leave + t;
                if (best[v] == -1 || arrive < best[v]) {
                    best[v] = arrive;  // viz: ride
                    heap.add(new long[] {arrive, v});
                }
            }
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] highways = new int[m][5];
        for (int[] r : highways)
            for (int i = 0; i < 5; i++) r[i] = in.nextInt();
        System.out.println(earliestArrival(n, highways));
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

import java.io.*;
import java.util.*;

public class Main {
    // bridges[i] is {u, v, w, a, b}.
    static long earliestArrival(int n, long[][] bridges) {
        List<List<long[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (long[] e : bridges) {
            if (e[2] > e[3]) continue;
            near.get((int) e[0]).add(new long[] {e[1], e[2], e[3], e[4]});
            near.get((int) e[1]).add(new long[] {e[0], e[2], e[3], e[4]});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long t = top[0];
            int u = (int) top[1];
            if (best[u] >= 0) continue;
            best[u] = t;  // viz: settle
            for (long[] e : near.get(u)) {
                int v = (int) e[0];
                if (best[v] >= 0) continue;
                long r = t % (e[2] + e[3]);
                long start = r + e[1] <= e[2] ? t : t - r + e[2] + e[3];
                heap.add(new long[] {start + e[1], v});  // viz: offer
            }
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] bridges = new long[m][5];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 5; k++) bridges[i][k] = in.nextLong();
        System.out.println(earliestArrival(n, bridges));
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

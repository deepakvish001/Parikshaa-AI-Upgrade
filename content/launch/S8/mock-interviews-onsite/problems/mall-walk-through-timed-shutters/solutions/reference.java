import java.io.*;
import java.util.*;

public class Main {
    // lanes[i] = {x, y, w, p, c}. Return the earliest arrival at n or -1.
    static long fastestWalk(int n, int[][] lanes) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] l : lanes) {
            near.get(l[0]).add(new int[] {l[1], l[2], l[3], l[4]});
            near.get(l[1]).add(new int[] {l[0], l[2], l[3], l[4]});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        best[1] = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();  // viz: pop
            long t = top[0];
            int at = (int) top[1];
            if (at == n) return t;
            if (t > best[at]) continue;
            for (int[] e : near.get(at)) {
                int to = e[0], w = e[1], p = e[2], c = e[3];
                long r = t % (p + c);
                long arrive = (r < p ? t : t + p + c - r) + w;
                if (best[to] < 0 || arrive < best[to]) {
                    best[to] = arrive;
                    heap.add(new long[] {arrive, to});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lanes = new int[m][5];
        for (int[] l : lanes)
            for (int j = 0; j < 5; j++) l[j] = in.nextInt();
        System.out.println(fastestWalk(n, lanes));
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

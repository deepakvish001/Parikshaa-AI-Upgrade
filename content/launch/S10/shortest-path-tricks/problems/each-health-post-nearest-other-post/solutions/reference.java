import java.io.*;
import java.util.*;

public class Main {
    // roads holds {u, v, w}. Return one value for each post, in order.
    static long[] nearestPost(int n, int[] posts, int[][] roads) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2]});
            adj.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long[] far = new long[n + 1];
        int[] owner = new int[n + 1];
        Arrays.fill(far, Long.MAX_VALUE);
        Arrays.fill(owner, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        for (int i = 0; i < posts.length; i++) {
            far[posts[i]] = 0;
            owner[posts[i]] = i;
            heap.add(new long[] {0, posts[i]});
        }
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int u = (int) top[1];
            if (top[0] != far[u]) continue;
            for (int[] e : adj.get(u))
                if (top[0] + e[1] < far[e[0]]) {
                    far[e[0]] = top[0] + e[1];
                    owner[e[0]] = owner[u];
                    heap.add(new long[] {far[e[0]], e[0]});
                }
        }
        long[] best = new long[posts.length];
        Arrays.fill(best, Long.MAX_VALUE);
        for (int[] r : roads) {
            int a = owner[r[0]], b = owner[r[1]];
            if (a != b && a >= 0 && b >= 0) {
                long through = far[r[0]] + r[2] + far[r[1]];
                best[a] = Math.min(best[a], through);  // viz: join
                best[b] = Math.min(best[b], through);
            }
        }
        for (int i = 0; i < best.length; i++)
            if (best[i] == Long.MAX_VALUE) best[i] = -1;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] posts = new int[k];
        for (int i = 0; i < k; i++) posts[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : nearestPost(n, posts, roads)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

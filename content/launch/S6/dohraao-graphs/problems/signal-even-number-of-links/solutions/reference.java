import java.io.*;
import java.util.*;

public class Main {
    static long[] evenDelays(int n, int[][] links) {
        List<int[]>[] adj = new List[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : links) {
            adj[e[0] - 1].add(new int[] {e[1] - 1, e[2]});
            adj[e[1] - 1].add(new int[] {e[0] - 1, e[2]});
        }
        long big = Long.MAX_VALUE / 4;
        long[] best = new long[2 * n];
        Arrays.fill(best, big);
        best[0] = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 0});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int s = (int) top[1];
            if (d > best[s]) continue;
            int u = s / 2, odd = s % 2;  // viz: take
            for (int[] e : adj[u]) {
                int t = 2 * e[0] + 1 - odd;
                if (d + e[1] < best[t]) {
                    best[t] = d + e[1];
                    heap.add(new long[] {best[t], t});
                }
            }
        }
        long[] answer = new long[n];
        for (int i = 0; i < n; i++) answer[i] = best[2 * i] < big ? best[2 * i] : -1;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] links = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) links[i][j] = in.nextInt();
        long[] answer = evenDelays(n, links);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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

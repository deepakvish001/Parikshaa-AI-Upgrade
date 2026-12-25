import java.io.*;
import java.util.*;

public class Main {
    // paths[i] is {u, v, w}. Return the fewest minutes, or -1.
    static long quickestTrip(int n, int temple, int[][] paths) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int i = 0; i < paths.length; i++) {
            near.get(paths[i][0]).add(new int[] {paths[i][1], paths[i][2], i});
            near.get(paths[i][1]).add(new int[] {paths[i][0], paths[i][2], i});
        }
        int[] first = new int[2 * n + 2];
        Arrays.fill(first, -2);
        boolean[] done = new boolean[2 * n + 2];
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 2 + (temple == 1 ? 1 : 0), -1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int key = (int) top[1], came = (int) top[2];
            int at = key / 2;
            boolean has = key % 2 == 1;
            if (done[key]) continue;
            List<int[]> steps;
            if (first[key] == -2) {
                if (at == n && has) return d;
                first[key] = came;  // viz: take
                steps = near.get(at);
            } else {
                if (first[key] == came) continue;
                done[key] = true;
                int skipped = first[key];
                if (skipped < 0) continue;
                steps = new ArrayList<>();
                steps.add(new int[] {paths[skipped][0] + paths[skipped][1] - at, paths[skipped][2], skipped});
                came = -1;
            }
            for (int[] e : steps) {
                if (e[2] == came) continue;
                int nxt = 2 * e[0] + (has || e[0] == temple ? 1 : 0);
                if (!done[nxt]) heap.add(new long[] {d + e[1], nxt, e[2]});
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), p = in.nextInt();
        int[][] paths = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) paths[i][j] = in.nextInt();
        System.out.println(quickestTrip(n, p, paths));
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

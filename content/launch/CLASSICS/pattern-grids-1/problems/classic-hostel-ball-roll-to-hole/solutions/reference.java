import java.io.*;
import java.util.*;

public class Main {
    // grid has h strings of length w. Return the fewest cells rolled, or -1.
    static int fewestRoll(int h, int w, String[] grid, int sr, int sc, int tr, int tc) {
        int[][] dist = new int[h][w];
        for (int[] row : dist) Arrays.fill(row, -1);
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        dist[sr][sc] = 0;
        heap.add(new int[] {0, sr, sc});
        int[] rowStep = {-1, 1, 0, 0};
        int[] colStep = {0, 0, -1, 1};
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int d = top[0], r = top[1], c = top[2];
            if (d > dist[r][c]) continue;
            if (r == tr && c == tc) return d;
            for (int k = 0; k < 4; k++) {
                int nr = r, nc = c, nd = d;
                while (true) {
                    int ar = nr + rowStep[k], ac = nc + colStep[k];
                    if (ar < 0 || ar >= h || ac < 0 || ac >= w || grid[ar].charAt(ac) != '.') break;
                    nr = ar;
                    nc = ac;
                    nd++;
                }
                if (dist[nr][nc] == -1 || nd < dist[nr][nc]) {
                    dist[nr][nc] = nd;  // viz: reach
                    heap.add(new int[] {nd, nr, nc});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt();
        String[] grid = new String[h];
        for (int i = 0; i < h; i++) grid[i] = in.next();
        int sr = in.nextInt(), sc = in.nextInt(), tr = in.nextInt(), tc = in.nextInt();
        System.out.println(fewestRoll(h, w, grid, sr, sc, tr, tc));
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

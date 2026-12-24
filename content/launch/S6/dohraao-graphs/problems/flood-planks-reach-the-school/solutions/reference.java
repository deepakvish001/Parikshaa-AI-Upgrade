import java.io.*;
import java.util.*;

public class Main {
    static int fewestPlanks(char[][] grid, int reach) {
        int r = grid.length, c = grid[0].length, big = 1000000000;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int[] best = new int[r * c];
        Arrays.fill(best, big);
        best[0] = 0;
        List<Integer> now = new ArrayList<>();
        now.add(0);
        for (int planks = 0; !now.isEmpty(); planks++) {
            List<Integer> later = new ArrayList<>();
            for (int h = 0; h < now.size(); h++) {
                int cell = now.get(h);
                if (best[cell] < planks) continue;
                int i = cell / c, j = cell % c;  // viz: open
                for (int k = 0; k < 4; k++) {
                    for (int d = 1; d <= reach; d++) {
                        int x = i + dr[k] * d, y = j + dc[k] * d;
                        if (x < 0 || x >= r || y < 0 || y >= c) break;
                        int cost = planks + (d > 1 ? 1 : 0);
                        if (grid[x][y] == '.' && cost < best[x * c + y]) {
                            best[x * c + y] = cost;
                            (d == 1 ? now : later).add(x * c + y);
                        }
                    }
                }
            }
            now = later;
        }
        return best[r * c - 1] < big ? best[r * c - 1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), reach = in.nextInt();
        char[][] grid = new char[r][];
        for (int i = 0; i < r; i++) grid[i] = in.next().toCharArray();
        System.out.println(fewestPlanks(grid, reach));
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

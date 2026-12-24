import java.io.*;
import java.util.*;

public class Main {
    static int leaveTime(String[] grid, int k) {
        int r = grid.length, c = grid[0].length();
        String flat = String.join("", grid);
        int[][] dist = new int[3][r * c];
        int[] queue = new int[r * c];
        for (int w = 0; w < 3; w++) {
            int[] d = dist[w];
            Arrays.fill(d, -1);
            int start = flat.indexOf("ABG".charAt(w));
            d[start] = 0;
            queue[0] = start;
            int size = 1;
            for (int i = 0; i < size; i++) {
                int cell = queue[i], a = cell / c, b = cell % c;
                int[] xs = {a + 1, a - 1, a, a}, ys = {b, b, b + 1, b - 1};
                for (int t = 0; t < 4; t++) {
                    int x = xs[t], y = ys[t];
                    if (x < 0 || y < 0 || x >= r || y >= c || flat.charAt(x * c + y) == '#' || d[x * c + y] >= 0) continue;
                    d[x * c + y] = d[cell] + 1;
                    queue[size++] = x * c + y;  // viz: search
                }
            }
        }
        int best = -1;
        for (int cell = 0; cell < r * c; cell++) {
            int a = dist[0][cell], b = dist[1][cell], g = dist[2][cell];
            if (a < 0 || b < 0 || g < 0) continue;
            int total = k * Math.max(a, b) + g;
            if (best < 0 || total < best) best = total;  // viz: better
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        int k = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(leaveTime(grid, k));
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

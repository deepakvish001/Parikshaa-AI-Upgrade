import java.io.*;
import java.util.*;

public class Main {
    // grid: the market rows, speed: the speeds of A, B, C. Return {minutes, row, column} or {-1}.
    static int[] meetSpot(String[] grid, int[] speed) {
        int rows = grid.length, cols = grid[0].length(), total = rows * cols;
        char[] flat = String.join("", grid).toCharArray();
        int[][] dist = new int[3][total];
        for (int k = 0; k < 3; k++) {
            int[] d = dist[k];
            java.util.Arrays.fill(d, -1);
            int[] queue = new int[total];
            int size = 0;
            for (int i = 0; i < total; i++) if (flat[i] == 'A' + k) queue[size++] = i;
            d[queue[0]] = 0;
            for (int h = 0; h < size; h++) {
                int x = queue[h], r = x / cols, c = x % cols;
                int[] next = {r > 0 ? x - cols : -1, r < rows - 1 ? x + cols : -1, c > 0 ? x - 1 : -1, c < cols - 1 ? x + 1 : -1};
                for (int y : next) {
                    if (y >= 0 && d[y] < 0 && flat[y] != '#' && (speed[k] == 1 || flat[y] != '-')) {
                        d[y] = d[x] + 1;
                        queue[size++] = y;
                    }
                }
            }
        }
        int bt = -1, bs = 0, bi = 0;
        for (int i = 0; i < total; i++) {
            int minutes = 0, sum = 0;  // viz: cell
            boolean all = true;
            for (int k = 0; k < 3; k++) {
                if (dist[k][i] < 0) all = false;
                else {
                    minutes = Math.max(minutes, (dist[k][i] + speed[k] - 1) / speed[k]);
                    sum += dist[k][i];
                }
            }
            if (all && (bt < 0 || minutes < bt || (minutes == bt && sum < bs))) {
                bt = minutes; bs = sum; bi = i;  // viz: better
            }
        }
        if (bt < 0) return new int[] {-1};
        return new int[] {bt, bi / cols + 1, bi % cols + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        int[] speed = {in.nextInt(), in.nextInt(), in.nextInt()};
        String[] grid = new String[rows];
        for (int i = 0; i < rows; i++) grid[i] = in.next();
        int[] answer = meetSpot(grid, speed);
        if (answer.length == 1) System.out.println(answer[0]);
        else System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] towerClusters(char[][] grid) {
        int r = grid.length, c = grid[0].length;
        boolean[] seen = new boolean[r * c];
        int[] stack = new int[r * c];
        int clusters = 0, biggest = 0;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        for (int start = 0; start < r * c; start++) {
            if (seen[start] || grid[start / c][start % c] != '#') continue;
            clusters++;
            seen[start] = true;
            int top = 0, size = 0;
            stack[top++] = start;
            while (top > 0) {
                int cell = stack[--top];
                size++;  // viz: take
                for (int d = 0; d < 4; d++) {
                    int a = cell / c + dr[d], b = cell % c + dc[d];
                    if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] == '#' && !seen[a * c + b]) {
                        seen[a * c + b] = true;
                        stack[top++] = a * c + b;
                    }
                }
            }
            biggest = Math.max(biggest, size);
        }
        return new int[] {clusters, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        char[][] grid = new char[r][];
        for (int i = 0; i < r; i++) grid[i] = in.next().toCharArray();
        int[] answer = towerClusters(grid);
        System.out.println(answer[0] + " " + answer[1]);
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

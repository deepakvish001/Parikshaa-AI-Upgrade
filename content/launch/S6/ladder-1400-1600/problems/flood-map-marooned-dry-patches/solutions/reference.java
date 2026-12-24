import java.io.*;
import java.util.*;

public class Main {
    static int[] maroonedPatches(String[] grid) {
        int r = grid.length, c = grid[0].length();
        boolean[] seen = new boolean[r * c];
        int[] todo = new int[r * c];
        int patches = 0, biggest = 0;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        for (int s = 0; s < r * c; s++) {
            if (grid[s / c].charAt(s % c) != '.' || seen[s]) continue;
            seen[s] = true;
            int top = 0, size = 0;
            todo[top++] = s;
            boolean edge = false;
            while (top > 0) {
                int cell = todo[--top];
                int a = cell / c, b = cell % c;
                size++;  // viz: take
                if (a == 0 || b == 0 || a == r - 1 || b == c - 1) edge = true;
                for (int d = 0; d < 4; d++) {
                    int x = a + dr[d], y = b + dc[d];
                    if (x < 0 || y < 0 || x >= r || y >= c || grid[x].charAt(y) != '.' || seen[x * c + y]) continue;
                    seen[x * c + y] = true;
                    todo[top++] = x * c + y;
                }
            }
            if (!edge) {
                patches++;
                biggest = Math.max(biggest, size);
            }
        }
        return new int[] {patches, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        int[] answer = maroonedPatches(grid);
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

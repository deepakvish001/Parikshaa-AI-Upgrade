import java.io.*;
import java.util.*;

public class Main {
    static int r, c, size;
    static int[] moves, queue;
    static char[] flat;
    static final int[] DR = {-1, 0, 1, 0}, DC = {0, 1, 0, -1};

    static void go(int cell, int d, int made) {
        int a = cell / c + DR[d], b = cell % c + DC[d];
        if (a < 0 || b < 0 || a >= r || b >= c || flat[a * c + b] == '#') return;
        int key = (a * c + b) * 4 + d;
        if (moves[key] >= 0) return;
        moves[key] = made;
        queue[size++] = key;  // viz: push
    }

    static int fewestMoves(String[] grid) {
        r = grid.length;
        c = grid[0].length();
        flat = String.join("", grid).toCharArray();
        moves = new int[4 * r * c];
        queue = new int[4 * r * c];
        size = 0;
        Arrays.fill(moves, -1);
        for (int cell = 0; cell < r * c; cell++)
            if (flat[cell] == 'S')
                for (int d = 0; d < 4; d++) go(cell, d, 1);
        for (int i = 0; i < size; i++) {
            int key = queue[i], cell = key / 4, d = key % 4;
            if (flat[cell] == 'D') return moves[key];
            go(cell, d, moves[key] + 1);
            go(cell, (d + 1) % 4, moves[key] + 1);
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt();
        in.nextInt();
        String[] grid = new String[rows];
        for (int i = 0; i < rows; i++) grid[i] = in.next();
        System.out.println(fewestMoves(grid));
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

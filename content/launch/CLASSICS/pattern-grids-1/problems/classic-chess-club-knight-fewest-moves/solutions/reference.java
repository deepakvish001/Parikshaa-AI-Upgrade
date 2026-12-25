import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest knight moves from (0, 0) to (x, y).
    static int fewestKnightMoves(int x, int y) {
        x = Math.abs(x);
        y = Math.abs(y);
        int side = Math.max(x, y) + 5;
        int[][] moves = new int[side][side];
        for (int[] row : moves) Arrays.fill(row, -1);
        moves[2][2] = 0;
        int[] order = new int[side * side];
        order[0] = 2 * side + 2;
        int count = 1;
        int[] p = {2, 1, 2, -1, 1, -2, -1, -2};
        int[] q = {1, 2, -1, 2, -2, 1, -2, -1};
        for (int head = 0; head < count; head++) {
            int i = order[head] / side, j = order[head] % side;
            if (i == x + 2 && j == y + 2) break;
            for (int k = 0; k < 8; k++) {
                int a = i + p[k], b = j + q[k];
                if (a >= 0 && a < side && b >= 0 && b < side && moves[a][b] == -1) {
                    moves[a][b] = moves[i][j] + 1;  // viz: reach
                    order[count++] = a * side + b;
                }
            }
        }
        return moves[x + 2][y + 2];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int x = in.nextInt(), y = in.nextInt();
        System.out.println(fewestKnightMoves(x, y));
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

import java.io.*;
import java.util.*;

public class Main {
    // board holds the rows. Return the fewest moves from S to T, or -1.
    static int fewestMoves(String[] board) {
        int r = board.length, c = board[0].length();
        String grid = String.join("", board);
        int[][] di = {{1, -1, 0, 0}, {1, 1, -1, -1}, {2, 2, -2, -2, 1, 1, -1, -1}};
        int[][] dj = {{0, 0, 1, -1}, {1, -1, 1, -1}, {1, -1, 1, -1, 2, -2, 2, -2}};
        int[] d = new int[3 * r * c], queue = new int[3 * r * c];
        Arrays.fill(d, -1);
        int start = 3 * grid.indexOf('S');
        d[start] = 0;
        queue[0] = start;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int state = queue[head], cell = state / 3, style = state % 3;
            if (grid.charAt(cell) == 'T') return d[state];
            for (int k = 0; k < di[style].length; k++) {
                int x = cell / c + di[style][k], y = cell % c + dj[style][k];
                if (x < 0 || x >= r || y < 0 || y >= c || grid.charAt(x * c + y) == '#') continue;
                char mark = grid.charAt(x * c + y);
                int now = mark == 'W' ? 0 : mark == 'D' ? 1 : mark == 'H' ? 2 : style;
                int nxt = 3 * (x * c + y) + now;
                if (d[nxt] < 0) {
                    d[nxt] = d[state] + 1;  // viz: move
                    queue[tail++] = nxt;
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] board = new String[r];
        for (int i = 0; i < r; i++) board[i] = in.next();
        System.out.println(fewestMoves(board));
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

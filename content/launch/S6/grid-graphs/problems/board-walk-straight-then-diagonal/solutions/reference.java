import java.io.*;
import java.util.*;

public class Main {
    // board holds n strings of . # S E. Return the fewest moves, or -1.
    static int fewestMoves(String[] board) {
        int n = board.length, m = board[0].length();
        String joined = String.join("", board);
        char[] cells = joined.toCharArray();
        int[][] dr = {{1, -1, 0, 0}, {1, 1, -1, -1}};
        int[][] dc = {{0, 0, 1, -1}, {1, -1, 1, -1}};
        int[] dist = new int[2 * n * m], queue = new int[2 * n * m];
        for (int i = 0; i < dist.length; i++) dist[i] = -1;
        queue[0] = 2 * joined.indexOf('S');
        dist[queue[0]] = 0;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int state = queue[head], v = state / 2, parity = state % 2;
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[parity][d], b = v % m + dc[parity][d];
                if (a < 0 || a >= n || b < 0 || b >= m || cells[a * m + b] == '#') continue;
                int nxt = 2 * (a * m + b) + 1 - parity;
                if (dist[nxt] >= 0) continue;
                dist[nxt] = dist[state] + 1;  // viz: move
                if (cells[a * m + b] == 'E') return dist[nxt];
                queue[tail++] = nxt;
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] board = new String[n];
        for (int i = 0; i < n; i++) board[i] = in.next();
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

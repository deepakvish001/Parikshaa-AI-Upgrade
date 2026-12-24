import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings of . # A B. Return the fewest commands, or -1.
    static int meetMoves(String[] rows) {
        int n = rows.length, m = rows[0].length(), size = n * m;
        String joined = String.join("", rows);
        char[] cells = joined.toCharArray();
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1}, other = {0, 1, 3, 2};
        int[][] step = new int[4][size];
        for (int d = 0; d < 4; d++)
            for (int v = 0; v < size; v++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                step[d][v] = (a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] != '#') ? a * m + b : v;
            }
        int[] dist = new int[size * size], queue = new int[size * size];
        Arrays.fill(dist, -1);
        queue[0] = joined.indexOf('A') * size + joined.indexOf('B');
        dist[queue[0]] = 0;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int state = queue[head], a = state / size, b = state % size;
            for (int d = 0; d < 4; d++) {
                int x = step[d][a], y = step[other[d]][b];
                if (x == y) return dist[state] + 1;
                int nxt = x * size + y;
                if (dist[nxt] < 0) {
                    dist[nxt] = dist[state] + 1;
                    queue[tail++] = nxt;  // viz: pair
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        System.out.println(meetMoves(rows));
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

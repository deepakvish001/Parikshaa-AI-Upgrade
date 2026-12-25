import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings of . K E R B. Return the fewest moves, or -1.
    static int safeWalk(String[] rows) {
        int n = rows.length, m = rows[0].length();
        String joined = String.join("", rows);
        char[] cells = joined.toCharArray();
        int[] dr = {1, -1, 0, 0, 1, 1, -1, -1}, dc = {0, 0, 1, -1, 1, -1, 1, -1};
        boolean[] danger = new boolean[n * m];
        for (int d = 0; d < 8; d++) {
            char want = d < 4 ? 'R' : 'B';
            boolean[] lit = new boolean[n * m];
            for (int i = 0; i < n; i++) {
                int r = dr[d] >= 0 ? i : n - 1 - i, a = r - dr[d];
                if (a < 0 || a >= n) continue;
                for (int j = 0; j < m; j++) {
                    int c = dc[d] >= 0 ? j : m - 1 - j, b = c - dc[d];
                    if (b < 0 || b >= m) continue;
                    int prev = a * m + b;
                    char piece = cells[prev];
                    boolean hit = (piece == 'R' || piece == 'B') ? piece == want : lit[prev];
                    if (hit) {
                        lit[r * m + c] = true;
                        danger[r * m + c] = true;
                    }
                }
            }
        }
        int[] dist = new int[n * m], queue = new int[n * m];
        Arrays.fill(dist, -1);
        queue[0] = joined.indexOf('K');
        dist[queue[0]] = 0;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int v = queue[head];
            if (cells[v] == 'E') return dist[v];
            for (int d = 0; d < 8; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a < 0 || a >= n || b < 0 || b >= m) continue;
                int u = a * m + b;
                if (dist[u] < 0 && !danger[u] && (cells[u] == '.' || cells[u] == 'E')) {
                    dist[u] = dist[v] + 1;  // viz: move
                    queue[tail++] = u;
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
        System.out.println(safeWalk(rows));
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

import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings of . # S E. Return the fewest steps, or -1.
    static int shortestSneak(String[] rows, int k) {
        int n = rows.length, m = rows[0].length(), wide = k + 1;
        String joined = String.join("", rows);
        char[] cells = joined.toCharArray();
        int[] dist = new int[n * m * wide], queue = new int[n * m * wide];
        Arrays.fill(dist, -1);
        queue[0] = joined.indexOf('S') * wide;
        dist[queue[0]] = 0;
        int tail = 1;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        for (int head = 0; head < tail; head++) {
            int state = queue[head], v = state / wide, used = state % wide;
            if (cells[v] == 'E') return dist[state];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a < 0 || a >= n || b < 0 || b >= m) continue;
                int u = a * m + b;
                boolean wall = cells[u] == '#';
                if (wall && (cells[v] == '#' || used == k)) continue;
                int nxt = u * wide + used + (wall ? 1 : 0);
                if (dist[nxt] < 0) {
                    dist[nxt] = dist[state] + 1;  // viz: move
                    queue[tail++] = nxt;
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        int k = in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        System.out.println(shortestSneak(rows, k));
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

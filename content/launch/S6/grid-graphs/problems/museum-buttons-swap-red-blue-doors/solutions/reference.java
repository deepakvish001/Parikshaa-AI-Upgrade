import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings. Return the fewest steps, or -1.
    static int fewestSteps(String[] rows) {
        int n = rows.length, m = rows[0].length();
        String joined = String.join("", rows);
        char[] cells = joined.toCharArray();
        int[] dist = new int[2 * n * m], queue = new int[2 * n * m];
        Arrays.fill(dist, -1);
        queue[0] = 2 * joined.indexOf('S');
        dist[queue[0]] = 0;
        int tail = 1;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        for (int head = 0; head < tail; head++) {
            int state = queue[head], v = state / 2, swapped = state % 2;
            if (cells[v] == 'E') return dist[state];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a < 0 || a >= n || b < 0 || b >= m) continue;
                int u = a * m + b;
                char ch = cells[u];
                if (ch == '#' || (ch == 'R' && swapped == 1) || (ch == 'B' && swapped == 0)) continue;
                int nxt = 2 * u + (swapped ^ (ch == '*' ? 1 : 0));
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
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        System.out.println(fewestSteps(rows));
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

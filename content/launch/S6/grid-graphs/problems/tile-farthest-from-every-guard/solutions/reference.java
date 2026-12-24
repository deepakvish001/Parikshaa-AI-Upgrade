import java.io.*;
import java.util.*;

public class Main {
    // floor holds n strings of . # G. Return the longest wait, or -1.
    static int worstWait(String[] floor) {
        int n = floor.length, m = floor[0].length();
        char[] cells = String.join("", floor).toCharArray();
        int[] dist = new int[n * m], queue = new int[n * m];
        int tail = 0;
        for (int v = 0; v < n * m; v++) {
            dist[v] = -1;
            if (cells[v] == 'G') {
                dist[v] = 0;
                queue[tail++] = v;
            }
        }
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        for (int head = 0; head < tail; head++) {
            int v = queue[head];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && cells[u] != '#' && dist[u] < 0) {
                    dist[u] = dist[v] + 1;  // viz: spread
                    queue[tail++] = u;
                }
            }
        }
        int worst = 0;
        for (int v = 0; v < n * m; v++) {
            if (cells[v] != '.') continue;
            if (dist[v] < 0) return -1;
            worst = Math.max(worst, dist[v]);
        }
        return worst;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] floor = new String[n];
        for (int i = 0; i < n; i++) floor[i] = in.next();
        System.out.println(worstWait(floor));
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

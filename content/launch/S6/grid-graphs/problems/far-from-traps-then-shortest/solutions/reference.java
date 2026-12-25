import java.io.*;
import java.util.*;

public class Main {
    static int stepsWith(int need, int n, int m, char[] cells, int[] danger, int start, int end) {
        if (danger[start] < need) return -1;
        int total = n * m;
        int[] dist = new int[total], todo = new int[total];
        Arrays.fill(dist, -1);
        dist[start] = 0;
        todo[0] = start;
        int tail = 1;
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        for (int head = 0; head < tail; head++) {
            int v = todo[head];
            if (v == end) return dist[v];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && dist[u] < 0 && danger[u] >= need && cells[u] != '#') {
                    dist[u] = dist[v] + 1;
                    todo[tail++] = u;
                }
            }
        }
        return -1;
    }

    // rows holds n strings of . # S E X. Return {safety, steps}.
    static int[] safestRoute(String[] rows) {
        int n = rows.length, m = rows[0].length(), total = n * m;
        String joined = String.join("", rows);
        char[] cells = joined.toCharArray();
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        int[] danger = new int[total], queue = new int[total];
        int tail = 0;
        for (int v = 0; v < total; v++) {
            danger[v] = -1;
            if (cells[v] == 'X') {
                danger[v] = 0;
                queue[tail++] = v;
            }
        }
        for (int head = 0; head < tail; head++) {
            int v = queue[head];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && danger[u] < 0) {
                    danger[u] = danger[v] + 1;  // viz: spread
                    queue[tail++] = u;
                }
            }
        }
        int start = joined.indexOf('S'), end = joined.indexOf('E');
        int low = 1, high = danger[start];
        int[] best = {-1, -1};
        while (low <= high) {
            int mid = (low + high) / 2;
            int steps = stepsWith(mid, n, m, cells, danger, start, end);
            if (steps >= 0) {
                best = new int[] {mid, steps};
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        int[] answer = safestRoute(rows);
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

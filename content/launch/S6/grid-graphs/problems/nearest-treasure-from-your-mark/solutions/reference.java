import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings of . # T @. Return {row, column, steps}.
    static int[] nearestTreasure(String[] rows) {
        int n = rows.length, m = rows[0].length();
        String joined = String.join("", rows);
        char[] cells = joined.toCharArray();
        int[] dist = new int[n * m], queue = new int[n * m];
        for (int v = 0; v < n * m; v++) dist[v] = -1;
        queue[0] = joined.indexOf('@');
        dist[queue[0]] = 0;
        int tail = 1;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        for (int head = 0; head < tail; head++) {
            int v = queue[head];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && cells[u] != '#' && dist[u] < 0) {
                    dist[u] = dist[v] + 1;  // viz: step
                    queue[tail++] = u;
                }
            }
        }
        int best = -1;
        for (int v = 0; v < n * m; v++)
            if (cells[v] == 'T' && dist[v] >= 0 && (best < 0 || dist[v] < dist[best])) best = v;
        if (best < 0) return new int[] {-1, -1, -1};
        return new int[] {best / m + 1, best % m + 1, dist[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        int[] answer = nearestTreasure(rows);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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

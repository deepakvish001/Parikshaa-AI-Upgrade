import java.io.*;
import java.util.*;

public class Main {
    // Return {doors, moves}, or {-1, -1} when T cannot be reached.
    static long[] stretcherRoute(String[] grid) {
        int r = grid.length, c = grid[0].length();
        long big = 1000000L;
        char[] cells = String.join("", grid).toCharArray();
        long[] best = new long[r * c];
        Arrays.fill(best, Long.MAX_VALUE);
        int start = String.join("", grid).indexOf('S');
        best[start] = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {0, start});
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long cost = top[0];
            int at = (int) top[1];
            if (cost > best[at]) continue;
            if (cells[at] == 'T') return new long[] {cost / big, cost % big};  // viz: pop
            for (int d = 0; d < 4; d++) {
                int a = at / c + dr[d], b = at % c + dc[d];
                if (a < 0 || a >= r || b < 0 || b >= c || cells[a * c + b] == '#') continue;
                int to = a * c + b;
                long add = cost + 1 + (cells[to] == 'D' ? big : 0);
                if (add < best[to]) {
                    best[to] = add;
                    heap.add(new long[] {add, to});
                }
            }
        }
        return new long[] {-1, -1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        long[] answer = stretcherRoute(grid);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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

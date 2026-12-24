import java.io.*;
import java.util.*;

public class Main {
    // plan holds n strings of . and #. Return the number of good walls.
    static int goodWalls(String[] plan, int k) {
        int n = plan.length, m = plan[0].length();
        char[] cells = String.join("", plan).toCharArray();
        int[] step = {m, -m, 1, -1};
        int[] label = new int[n * m], tiles = new int[n * m + 1], todo = new int[n * m];
        int halls = 0;
        for (int start = 0; start < n * m; start++) {
            if (cells[start] != '.' || label[start] != 0) continue;
            label[start] = ++halls;
            int top = 0, found = 0;
            todo[top++] = start;
            while (top > 0) {
                int v = todo[--top];
                found++;
                for (int d = 0; d < 4; d++) {
                    int u = v + step[d];
                    if (u < 0 || u >= n * m || (d >= 2 && u / m != v / m)) continue;
                    if (cells[u] == '.' && label[u] == 0) {
                        label[u] = halls;
                        todo[top++] = u;
                    }
                }
            }
            tiles[halls] = found;
        }
        int good = 0;
        for (int v = 0; v < n * m; v++) {
            if (cells[v] != '#') continue;
            int[] seen = new int[4];
            int total = 1;
            for (int d = 0; d < 4; d++) {
                int u = v + step[d];
                if (u < 0 || u >= n * m || (d >= 2 && u / m != v / m)) continue;
                int hall = label[u];
                if (hall != 0 && hall != seen[0] && hall != seen[1] && hall != seen[2]) {
                    seen[d] = hall;
                    total += tiles[hall];
                }
            }
            if (total >= k) good++;  // viz: wall
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        int k = in.nextInt();
        String[] plan = new String[n];
        for (int i = 0; i < n; i++) plan[i] = in.next();
        System.out.println(goodWalls(plan, k));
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

import java.io.*;
import java.util.*;

public class Main {
    // grid holds equal-length rows. Return the smallest sum, or -1.
    static int tankWalk(String[] grid) {
        int width = grid[0].length() + 2;
        String edge = "#".repeat(width);
        StringBuilder all = new StringBuilder(edge);
        for (String row : grid) all.append('#').append(row).append('#');
        char[] text = all.append(edge).toString().toCharArray();
        int cells = text.length, houses = 0;
        int[] total = new int[cells], reached = new int[cells], queue = new int[cells + 1], dist = new int[cells];
        int[] steps = {-width, width, -1, 1};
        for (int house = 0; house < cells; house++) {
            if (text[house] != 'H') continue;
            houses++;
            boolean[] seen = new boolean[cells];
            int tail = 0;
            queue[tail++] = house;  // viz: house
            dist[house] = 0;
            for (int head = 0; head < tail; head++) {
                int at = queue[head];
                for (int d : steps) {
                    int to = at + d;
                    if (!seen[to] && text[to] == '.') {
                        seen[to] = true;
                        dist[to] = dist[at] + 1;
                        total[to] += dist[to];
                        reached[to]++;
                        queue[tail++] = to;
                    }
                }
            }
        }
        int best = -1;
        for (int at = 0; at < cells; at++)
            if (text[at] == '.' && reached[at] == houses && (best < 0 || total[at] < best))
                best = total[at];  // viz: best
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(tankWalk(grid));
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

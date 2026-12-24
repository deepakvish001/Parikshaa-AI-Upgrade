import java.io.*;
import java.util.*;

public class Main {
    // grid holds the rows. Return the fewest right turns, or -1.
    static int fewestRightTurns(String[] grid) {
        int r = grid.length, c = grid[0].length();
        String flat = String.join("", grid);
        int start = flat.indexOf('S'), end = flat.indexOf('T');
        int[] dx = {-1, 0, 1, 0}, dy = {0, 1, 0, -1};
        int[] turns = {0, 3, 1}, prices = {0, 0, 1};
        int[] d = new int[4 * r * c];
        Arrays.fill(d, 1000000000);
        ArrayDeque<Integer> line = new ArrayDeque<>();
        for (int h = 0; h < 4; h++) {
            d[start * 4 + h] = 0;
            line.addLast(start * 4 + h);
        }
        while (!line.isEmpty()) {
            int state = line.pollFirst();
            int cell = state / 4, h = state % 4, i = cell / c, j = cell % c;
            for (int k = 0; k < 3; k++) {
                int nh = (h + turns[k]) % 4, x = i + dx[nh], y = j + dy[nh];
                if (x < 0 || x >= r || y < 0 || y >= c || flat.charAt(x * c + y) == '#') continue;
                int nxt = (x * c + y) * 4 + nh;
                if (d[state] + prices[k] < d[nxt]) {
                    d[nxt] = d[state] + prices[k];  // viz: drive
                    if (prices[k] == 1) line.addLast(nxt);
                    else line.addFirst(nxt);
                }
            }
        }
        int best = 1000000000;
        for (int h = 0; h < 4; h++) best = Math.min(best, d[end * 4 + h]);
        return best < 1000000000 ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(fewestRightTurns(grid));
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

import java.io.*;
import java.util.*;

public class Main {
    // floor holds the rows. Return the fewest rolls to stand on T with the lid up, or -1.
    static int fewestRolls(String[] floor) {
        int r = floor.length, c = floor[0].length();
        String grid = String.join("", floor);
        int[] di = {-1, 0, 1, 0}, dj = {0, 1, 0, -1};
        int[] d = new int[5 * r * c], queue = new int[5 * r * c];
        Arrays.fill(d, -1);
        int start = 5 * grid.indexOf('S');
        d[start] = 0;
        queue[0] = start;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int state = queue[head], cell = state / 5, lid = state % 5;
            if (lid == 0 && grid.charAt(cell) == 'T') return d[state];
            for (int k = 0; k < 4; k++) {
                int x = cell / c + di[k], y = cell % c + dj[k];
                if (lid == k + 1 || x < 0 || x >= r || y < 0 || y >= c || grid.charAt(x * c + y) == '#') continue;
                int turned = lid == 0 ? k + 1 : lid == (k + 2) % 4 + 1 ? 0 : lid;
                int nxt = 5 * (x * c + y) + turned;
                if (d[nxt] < 0) {
                    d[nxt] = d[state] + 1;  // viz: roll
                    queue[tail++] = nxt;
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] rows = new String[r];
        for (int i = 0; i < r; i++) rows[i] = in.next();
        System.out.println(fewestRolls(rows));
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

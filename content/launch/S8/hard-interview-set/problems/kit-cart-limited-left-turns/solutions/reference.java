import java.io.*;
import java.util.*;

public class Main {
    static int fewestMoves(String[] grid, int K) {
        int C = grid[0].length(), W = C + 2, layers = K + 1;
        StringBuilder all = new StringBuilder("#".repeat(W));
        for (String row : grid) all.append('#').append(row).append('#');
        all.append("#".repeat(W));
        char[] flat = all.toString().toCharArray();
        int[] step = {-W, 1, W, -1};
        boolean[] seen = new boolean[flat.length * 4 * layers];
        int start = all.indexOf("S");
        List<int[]> frontier = new ArrayList<>();
        for (int d = 0; d < 4; d++) frontier.add(new int[] {start, d, 0});
        int moves = 0;
        boolean first = true;
        while (!frontier.isEmpty()) {
            List<int[]> nxt = new ArrayList<>();
            for (int[] state : frontier) {
                int cell = state[0], d = state[1], used = state[2];
                for (int turn = 0; turn < 3; turn++) {
                    if (first && turn > 0) break;
                    if (turn == 2 && used >= K) break;
                    int nd = turn == 0 ? d : turn == 1 ? (d + 1) % 4 : (d + 3) % 4;
                    int nu = used + (turn == 2 ? 1 : 0);
                    int to = cell + step[nd];
                    if (flat[to] == '#') continue;
                    if (flat[to] == 'T') return moves + 1;
                    int key = (to * 4 + nd) * layers + nu;
                    if (!seen[key]) {
                        seen[key] = true;
                        nxt.add(new int[] {to, nd, nu});
                    }
                }
            }
            frontier = nxt;
            first = false;
            moves++;  // viz: layer
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), K = in.nextInt();
        String[] grid = new String[R];
        for (int i = 0; i < R; i++) grid[i] = in.next();
        System.out.println(fewestMoves(grid, K));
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

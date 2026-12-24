import java.io.*;
import java.util.*;

public class Main {
    // closed[f] is true for a closed floor. Return the fewest presses or -1.
    static int liftPresses(int n, int s, int t, int u, int d, boolean[] closed) {
        if (s == t) return 0;
        boolean[] seen = new boolean[(n + 1) * 5];
        List<int[]> frontier = new ArrayList<>();
        frontier.add(new int[] {s, 0});
        int presses = 0;
        while (!frontier.isEmpty()) {
            presses++;
            List<int[]> nxt = new ArrayList<>();
            for (int[] state : frontier) {
                int floor = state[0], code = state[1];
                for (int way = 0; way < 2; way++) {
                    int to = way == 0 ? floor + u : floor - d;
                    if (to < 1 || to > n || closed[to] || code == way * 2 + 2) continue;
                    int fresh = code == way * 2 + 1 ? way * 2 + 2 : way * 2 + 1;
                    if (to == t) return presses;
                    if (!seen[to * 5 + fresh]) {
                        seen[to * 5 + fresh] = true;
                        nxt.add(new int[] {to, fresh});
                    }
                }
            }
            frontier = nxt;  // viz: press
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int u = in.nextInt(), d = in.nextInt(), m = in.nextInt();
        boolean[] closed = new boolean[n + 1];
        for (int i = 0; i < m; i++) closed[in.nextInt()] = true;
        System.out.println(liftPresses(n, s, t, u, d, closed));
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

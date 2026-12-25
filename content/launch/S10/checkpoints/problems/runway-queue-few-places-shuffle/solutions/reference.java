import java.io.*;
import java.util.*;

public class Main {
    // sep is a c x c table, ready and kind are in queue order; kind values are 1..c.
    static int lastTakeoff(int a, int b, int[][] sep, int[] ready, int[] kind) {
        int n = ready.length, c = sep.length;
        int size = (1 << (a + b)) * 2 * (c + 1);
        int none = Integer.MAX_VALUE;
        int[] states = new int[size], nxt = new int[size];
        Arrays.fill(states, none);
        states[((1 << b) - 1) * (c + 1) + c] = 0;
        for (int turn = 0; turn < n; turn++) {
            int low = turn - b;
            Arrays.fill(nxt, none);
            for (int s = 0; s < size; s++) {
                if (states[s] == none) continue;
                int mask = s / (c + 1), last = s % (c + 1);
                int end = (low >= 0 && (mask & 1) == 0) ? 0 : a + b;
                for (int t = 0; t <= end; t++) {
                    int i = low + t;
                    if (((mask >> t) & 1) != 0 || i >= n) continue;
                    int y = kind[i] - 1;
                    int at = ready[i];
                    if (last < c) at = Math.max(at, states[s] + sep[last][y]);
                    int key = ((mask | 1 << t) >> 1) * (c + 1) + y;
                    nxt[key] = Math.min(nxt[key], at);
                }
            }
            int[] swap = states;
            states = nxt;  // viz: turn
            nxt = swap;
        }
        int best = none;
        for (int x : states) best = Math.min(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[][] sep = new int[c][c];
        for (int[] row : sep)
            for (int y = 0; y < c; y++) row[y] = in.nextInt();
        int[] ready = new int[n], kind = new int[n];
        for (int i = 0; i < n; i++) {
            ready[i] = in.nextInt();
            kind[i] = in.nextInt();
        }
        System.out.println(lastTakeoff(a, b, sep, ready, kind));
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

import java.io.*;
import java.util.*;

public class Main {
    // parent[i], colour[i] ('R' or 'B') for i = 1..n. Return the three counts.
    static long[] polePairs(int n, int[] parent, char[] colour) {
        int[] blue = new int[n + 1], red = new int[n + 1], above = new int[n + 1], node = new int[n + 1];
        char[] side = new char[n + 1];
        long[] same = new long[n + 1];
        int nodes = 1;
        for (int i = 1; i <= n; i++) {
            int p = node[parent[i]];
            int child = colour[i] == 'R' ? red[p] : blue[p];
            if (child == 0) {
                child = nodes++;
                if (colour[i] == 'R') red[p] = child;
                else blue[p] = child;
                above[child] = p;
                side[child] = colour[i];
            }
            node[i] = child;
            same[child] = 1;
        }
        long[] inside = same.clone(), start = new long[nodes], before = new long[nodes], lower = new long[nodes];
        for (int v = nodes - 1; v > 0; v--) inside[above[v]] += inside[v];
        for (int v = 0; v < nodes; v++) {
            int p = above[v];
            if (v > 0) start[v] = side[v] == 'R' ? before[p] + same[p] : start[p];
            before[v] = start[v] + (blue[v] > 0 ? inside[blue[v]] : 0);
        }
        int[] twin = new int[nodes];
        long rani = 0, equal = 0;
        for (int v = 1; v < nodes; v++) {
            int q = twin[above[v]];
            int want = q < 0 ? 0 : side[v] == 'R' ? blue[q] : red[q];
            twin[v] = want > 0 ? want : -1;
            if (want > 0) lower[v] = before[want];
            else if (q < 0) lower[v] = lower[above[v]];
            else lower[v] = side[v] == 'R' ? before[q] : before[q] + same[q];
            long opposite = want > 0 ? same[want] : 0;
            equal += same[v] * opposite;
            rani += same[v] * (n - lower[v] - opposite);  // viz: add
        }
        if (red[0] > 0) rani -= inside[red[0]];  // a design is not a pair with itself
        rani /= 2;
        equal /= 2;
        return new long[] {rani, equal, (long) n * (n - 1) / 2 - rani - equal};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) parent[i] = in.nextInt();
        long[] answer = polePairs(n, parent, (" " + in.next()).toCharArray());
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

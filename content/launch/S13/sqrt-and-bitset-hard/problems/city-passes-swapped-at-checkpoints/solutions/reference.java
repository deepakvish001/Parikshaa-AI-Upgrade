import java.io.*;
import java.util.*;

public class Main {
    // gates[i] = {a, b, c} of checkpoint i + 1. An event is {1, i, a, b, c} or {2, l, r, x, 0}.
    // Return {last pass, stops} for every event of type 2.
    static List<int[]> passTrips(int n, int k, int[][] gates, int[][] events) {
        final int SIZE = 128, UNIT = 1024;
        int blocks = n / SIZE + 1;
        int[][] table = new int[blocks][k + 1];
        boolean[] ready = new boolean[blocks];
        List<int[]> answers = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                gates[e[1] - 1] = new int[] {e[2], e[3], e[4]};
                ready[(e[1] - 1) / SIZE] = false;
                continue;
            }
            int i = e[1] - 1, r = e[2], x = e[3], stops = 0;
            while (i < r) {
                if (i % SIZE == 0 && i + SIZE <= r) {
                    int block = i / SIZE;
                    int[] t = table[block];
                    if (!ready[block]) {
                        for (int p = 0; p <= k; p++) t[p] = p;
                        for (int j = i + SIZE - 1; j >= i; j--) {
                            int[] g = gates[j];
                            Arrays.fill(t, g[0], g[1] + 1, t[g[2]] + UNIT);
                        }
                        ready[block] = true;
                    }
                    int value = t[x];
                    x = value % UNIT;
                    stops += value / UNIT;
                    i += SIZE;
                    continue;
                }
                int[] g = gates[i];
                if (g[0] <= x && x <= g[1]) {
                    stops++;
                    x = g[2];  // viz: stop
                }
                i++;
            }
            answers.add(new int[] {x, stops});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[][] gates = new int[n][3];
        for (int[] g : gates) {
            for (int j = 0; j < 3; j++) g[j] = in.nextInt();
        }
        int[][] events = new int[q][5];
        for (int[] e : events) {
            for (int j = 0; j < 4; j++) e[j] = in.nextInt();
            if (e[0] == 1) e[4] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] a : passTrips(n, k, gates, events)) out.append(a[0]).append(' ').append(a[1]).append('\n');
        System.out.print(out);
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

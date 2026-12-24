import java.io.*;
import java.util.*;

public class Main {
    // rules[i] = {type, u, v, d}. Return the earliest minutes, or null if impossible.
    static long[] departureTimes(int n, long[] ready, long[] last, int[][] rules) {
        long[] t = ready.clone();
        for (int round = 0; round <= n; round++) {
            boolean changed = false;
            for (int[] r : rules) {
                int x = r[0] == 1 ? r[1] - 1 : r[2] - 1, y = r[0] == 1 ? r[2] - 1 : r[1] - 1;
                long gap = r[0] == 1 ? r[3] : -r[3];
                if (t[x] + gap > t[y]) {
                    t[y] = t[x] + gap;  // viz: push
                    changed = true;
                    if (t[y] > last[y]) return null;
                }
            }
            if (!changed) return t;
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] ready = new long[n], last = new long[n];
        for (int i = 0; i < n; i++) ready[i] = in.nextLong();
        for (int i = 0; i < n; i++) last[i] = in.nextLong();
        int[][] rules = new int[m][4];
        for (int[] r : rules) for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        long[] t = departureTimes(n, ready, last, rules);
        if (t == null) System.out.println("NO");
        else {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(t[i]);
            System.out.println(out);
        }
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

import java.io.*;
import java.util.*;

public class Main {
    static int n, k;
    static int[] options, dayOf;
    static List<List<Integer>> adj;

    // Wrong: a clash "u v" is stored only in u's list. When v gets a day first, u never hears
    // about it, so u can later take the same day and two clashing papers share a day.
    static boolean fill(int left) {
        if (left == 0) return true;
        int v = -1;
        for (int u = 0; u < n; u++)
            if (dayOf[u] == 0 && (v == -1 || Integer.bitCount(options[u]) < Integer.bitCount(options[v]))) v = u;
        for (int d = 1; d <= k; d++) {
            int bit = 1 << (d - 1);
            if ((options[v] & bit) == 0) continue;
            dayOf[v] = d;
            List<Integer> changed = new ArrayList<>();
            boolean dead = false;
            for (int u : adj.get(v)) {
                if (dayOf[u] == 0 && (options[u] & bit) != 0) {
                    options[u] ^= bit;
                    changed.add(u);
                    if (options[u] == 0) dead = true;
                }
            }
            if (!dead && fill(left - 1)) return true;
            for (int u : changed) options[u] |= bit;
            dayOf[v] = 0;
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        k = in.nextInt();
        int m = in.nextInt();
        options = new int[n];
        for (int v = 0; v < n; v++) {
            int c = in.nextInt();
            for (int t = 0; t < c; t++) options[v] |= 1 << (in.nextInt() - 1);
        }
        adj = new ArrayList<>();
        for (int v = 0; v < n; v++) adj.add(new ArrayList<>());
        for (int e = 0; e < m; e++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1;
            adj.get(u).add(v);
        }
        dayOf = new int[n];
        fill(n);
        StringBuilder out = new StringBuilder();
        for (int v = 0; v < n; v++) out.append(dayOf[v]).append(v + 1 < n ? ' ' : '\n');
        System.out.print(out);
    }
}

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

import java.io.*;
import java.util.*;

public class Main {
    static int n, k;
    static int[] options, dayOf;
    static List<List<Integer>> adj;

    // Place the `left` papers still without a day. Returns true when every paper has a day.
    static boolean fill(int left) {
        if (left == 0) return true;
        // Most constrained first: the unplaced paper with the fewest options (smaller number on a tie).
        int v = -1;
        for (int u = 0; u < n; u++)
            if (dayOf[u] == 0 && (v == -1 || Integer.bitCount(options[u]) < Integer.bitCount(options[v]))) v = u;
        int choices = Integer.bitCount(options[v]);  // viz: pick
        for (int d = 1; d <= k; d++) {
            int bit = 1 << (d - 1);
            if ((options[v] & bit) == 0) continue;
            dayOf[v] = d;  // viz: place
            // Forward check: neighbours that are not placed lose day d.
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
            // Day d did not work for paper v: give the neighbours their day back.
            for (int u : changed) options[u] |= bit;
            dayOf[v] = 0;  // viz: undo
        }
        return false;
    }

    static int[] planDays(int[] allowed) {
        options = allowed.clone();
        dayOf = new int[n];
        fill(n);
        return dayOf;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        k = in.nextInt();
        int m = in.nextInt();
        int[] allowed = new int[n];
        for (int v = 0; v < n; v++) {
            int c = in.nextInt();
            for (int t = 0; t < c; t++) allowed[v] |= 1 << (in.nextInt() - 1);
        }
        adj = new ArrayList<>();
        for (int v = 0; v < n; v++) adj.add(new ArrayList<>());
        for (int e = 0; e < m; e++) {
            int u = in.nextInt() - 1, v = in.nextInt() - 1;
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        int[] d = planDays(allowed);
        StringBuilder out = new StringBuilder();
        for (int v = 0; v < n; v++) out.append(d[v]).append(v + 1 < n ? ' ' : '\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

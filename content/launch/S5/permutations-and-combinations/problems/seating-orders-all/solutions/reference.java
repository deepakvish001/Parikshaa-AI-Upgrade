import java.io.*;
import java.util.*;

public class Main {
    static int seatAll(String[] names, boolean[] used, int[] cur, int depth, StringBuilder lines) {
        int n = names.length;
        // Base case: every chair has a guest, so cur[0 .. n - 1] is one finished order.
        if (depth == n) {
            for (int k = 0; k < n; k++) {
                if (k > 0) lines.append(' ');
                lines.append(names[cur[k]]);
            }
            lines.append('\n');  // viz: leaf
            return 1;
        }
        int ways = 0;
        // Leap of faith: the call below lists every order of the free guests after cur, in order.
        // Try the free guests on the next chair in input order: guest 0 first, then guest 1, ...
        for (int g = 0; g < n; g++) {
            if (used[g]) continue;
            used[g] = true;
            cur[depth] = g;  // viz: place
            ways += seatAll(names, used, cur, depth + 1, lines);
            // Backtrack: mark the guest free again (cur[depth] is simply overwritten next time).
            used[g] = false;  // viz: back
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        for (int i = 0; i < n; i++) names[i] = in.next();
        StringBuilder lines = new StringBuilder();
        int count = seatAll(names, new boolean[n], new int[n], 0, lines);
        lines.append(count).append('\n');
        System.out.print(lines);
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

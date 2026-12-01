import java.io.*;
import java.util.*;

public class Main {
    static int pickTeams(int n, int k, int start, int[] cur, int size, StringBuilder lines) {
        // Base case: the team has k players, so cur[0 .. k - 1] is one finished team.
        if (size == k) {
            for (int i = 0; i < k; i++) {
                if (i > 0) lines.append(' ');
                lines.append(cur[i]);
            }
            lines.append('\n');  // viz: leaf
            return 1;
        }
        int need = k - size;
        int ways = 0;
        // Leap of faith: the call below lists every team that starts with cur + [p], in order.
        // Only players after the last pick are tried (start), so a team never repeats in another order.
        // Prune: p needs need - 1 more players after it, so p goes up to n - need + 1 only.
        for (int p = start; p <= n - need + 1; p++) {
            cur[size] = p;  // viz: pick
            ways += pickTeams(n, k, p + 1, cur, size + 1, lines);
        }
        return ways;  // viz: ret
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        StringBuilder lines = new StringBuilder();
        int count = pickTeams(n, k, 1, new int[k], 0, lines);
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

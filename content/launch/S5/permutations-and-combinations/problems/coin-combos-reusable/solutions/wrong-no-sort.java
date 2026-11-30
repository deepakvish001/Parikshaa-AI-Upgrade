import java.io.*;
import java.util.*;

public class Main {
    static int findCombos(int[] coins, int start, int left, ArrayList<Integer> cur, StringBuilder lines) {
        if (left == 0) {
            for (int i = 0; i < cur.size(); i++) {
                if (i > 0) lines.append(' ');
                lines.append(cur.get(i));
            }
            lines.append('\n');
            return 1;
        }
        int ways = 0;
        for (int i = start; i < coins.length; i++) {
            int c = coins[i];
            // This break is only safe on sorted coins. Here a big coin early in the
            // list stops the loop before the smaller coins after it are tried.
            if (c > left) break;
            cur.add(c);
            ways += findCombos(coins, i, left - c, cur, lines);
            cur.remove(cur.size() - 1);
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int k = in.nextInt();
        int[] coins = new int[m];
        for (int i = 0; i < m; i++) coins[i] = in.nextInt();
        // Wrong: the coins are used in input order, never sorted.
        StringBuilder lines = new StringBuilder();
        int count = findCombos(coins, 0, k, new ArrayList<>(), lines);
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

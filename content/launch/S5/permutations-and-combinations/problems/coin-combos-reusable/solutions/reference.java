import java.io.*;
import java.util.*;

public class Main {
    static int findCombos(int[] coins, int start, int left, ArrayList<Integer> cur, StringBuilder lines) {
        // Base case: nothing is left to pay, so cur is one finished combination.
        if (left == 0) {
            for (int i = 0; i < cur.size(); i++) {
                if (i > 0) lines.append(' ');
                lines.append(cur.get(i));
            }
            lines.append('\n');  // viz: leaf
            return 1;
        }
        int ways = 0;
        // Leap of faith: the call below lists every combination that starts with cur + [coin], in order.
        for (int i = start; i < coins.length; i++) {
            int c = coins[i];
            // coins is sorted, so every coin from here on is too big as well: stop the loop.
            if (c > left) {
                break;  // viz: stop
            }
            cur.add(c);  // viz: pick
            // The next call starts at i, not i + 1: the same coin may be used again.
            ways += findCombos(coins, i, left - c, cur, lines);
            // Backtrack: remove the last coin (by index, not by value).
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
        Arrays.sort(coins);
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

import java.io.*;
import java.util.*;

public class Main {
    static int listThalis(int[] prices, int i, ArrayList<Integer> cur, int total, int budget, StringBuilder lines) {
        // Base case: every dish is decided, so cur is one finished thali.
        if (i == prices.length) {
            lines.append(cur.size());
            for (int x : cur) lines.append(' ').append(x);
            lines.append('\n');
            int fits = (total <= budget) ? 1 : 0;  // viz: leaf
            return fits;
        }
        // Leap of faith: each call lists every thali of dishes i + 1 .. n - 1 after cur, in order.
        // 1. Skip dish i first.
        int skip = listThalis(prices, i + 1, cur, total, budget, lines);
        // 2. Then take dish i. All calls share the one list cur.
        cur.add(prices[i]);  // viz: take
        int take = listThalis(prices, i + 1, cur, total + prices[i], budget, lines);
        // Backtrack: remove the last item (by index, not by value), so the caller gets cur back.
        cur.remove(cur.size() - 1);
        int both = skip + take;  // viz: back
        return both;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int budget = in.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = in.nextInt();
        StringBuilder lines = new StringBuilder();
        int count = listThalis(prices, 0, new ArrayList<>(), 0, budget, lines);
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

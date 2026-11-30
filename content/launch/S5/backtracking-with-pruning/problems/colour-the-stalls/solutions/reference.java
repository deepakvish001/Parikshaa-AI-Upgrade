import java.io.*;
import java.util.*;

public class Main {
    static int paintFrom(int pos, String colours, String pattern, char[] cur, StringBuilder lines) {
        int n = pattern.length();
        // Base case: every stall has a colour, and every pair of neighbours was checked on the way.
        if (pos == n) {
            lines.append(cur).append('\n');  // viz: leaf
            return 1;
        }
        int ways = 0;
        // A pre-coloured stall has one choice; a free stall '?' tries every colour in the given order.
        String choices = pattern.charAt(pos) == '?' ? colours : String.valueOf(pattern.charAt(pos));
        for (int i = 0; i < choices.length(); i++) {
            char x = choices.charAt(i);
            // Check at once: the left neighbour is already painted, so a clash cuts this whole branch.
            if (pos > 0 && cur[pos - 1] == x) continue;
            cur[pos] = x;  // viz: place
            ways += paintFrom(pos + 1, colours, pattern, cur, lines);
            // Backtrack: cur[pos] is simply overwritten by the next try, so there is nothing to pop.
            cur[pos] = '?';  // viz: back
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        String colours = in.next();
        String pattern = in.next();
        StringBuilder lines = new StringBuilder();
        int count = paintFrom(0, colours, pattern, new char[n], lines);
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

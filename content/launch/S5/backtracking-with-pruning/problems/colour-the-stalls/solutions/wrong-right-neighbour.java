import java.io.*;
import java.util.*;

public class Main {
    static int paintFrom(int pos, String colours, String pattern, char[] cur, StringBuilder lines) {
        int n = pattern.length();
        if (pos == n) {
            lines.append(cur).append('\n');
            return 1;
        }
        int ways = 0;
        String choices = pattern.charAt(pos) == '?' ? colours : String.valueOf(pattern.charAt(pos));
        for (int i = 0; i < choices.length(); i++) {
            char x = choices.charAt(i);
            // Wrong: compares with the stall on the right, which is not painted yet. cur[pos + 1] holds
            // the pattern letter or a colour left over from an earlier branch, never the real neighbour.
            if (pos + 1 < n && cur[pos + 1] == x) continue;
            cur[pos] = x;
            ways += paintFrom(pos + 1, colours, pattern, cur, lines);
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
        int count = paintFrom(0, colours, pattern, pattern.toCharArray(), lines);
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

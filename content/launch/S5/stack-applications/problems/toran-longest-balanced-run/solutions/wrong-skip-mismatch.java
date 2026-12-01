// WRONG: when a closer meets an opener of another kind, it ignores that closer instead of making it a wall.
// In "(])" the ')' then matches the '(' and the stretch "(])" of length 3 is reported.
import java.io.*;
import java.util.*;

public class Main {
    // The opener that a closer needs: ')' -> '(', ']' -> '[', '}' -> '{'.
    static char openOf(char c) {
        if (c == ')') return '(';
        if (c == ']') return '[';
        return '{';
    }

    // Returns {length, start} of the longest balanced stretch, start counted from 1;
    // the leftmost one on ties; {0, 0} if there is none.
    static int[] longestBalanced(String s) {
        int n = s.length();
        // A stack on an int array. st[0] is a wall: the index just before the stretch that can still grow.
        // Above the wall are the indices of openers that are still waiting for their closer.
        int[] st = new int[n + 1];
        int top = 0;
        st[top++] = -1;
        int best = 0, start = 0;
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                st[top++] = i;
            } else if (top > 1 && s.charAt(st[top - 1]) == openOf(c)) {
                top--;
                // The stretch after the new top is balanced: it ends at i.
                int length = i - st[top - 1];
                if (length > best) {  // strict: an equal stretch found later is further right
                    best = length;
                    start = st[top - 1] + 2;
                }
            } else if (top == 1) {
                st[0] = i;  // a closer with no opener at all: new wall
            }
            // BUG: a closer of the wrong kind is just skipped, so a later closer can still
            // match an opener before it, and the stretch crosses the bad bead.
        }
        return new int[]{best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[] r = longestBalanced(in.next());
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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

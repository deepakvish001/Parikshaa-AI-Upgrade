import java.io.*;
import java.util.*;

public class Main {
    // For a closer, the opener it needs; 0 for an opener.
    static char needOf(char c) {
        if (c == ')') return '(';
        if (c == ']') return '[';
        if (c == '}') return '{';
        if (c == '>') return '<';
        return 0;
    }

    static int longestBalancedPrefix(String s) {
        char[] st = new char[s.length()];  // openers still waiting; st[sz - 1] is the newest
        int sz = 0;
        int best = 0;  // the longest balanced prefix found so far
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            char need = needOf(c);
            if (need == 0) {
                st[sz++] = c;  // viz: push
            } else {
                if (sz == 0 || st[sz - 1] != need) {
                    break;  // viz: fail
                }
                sz--;  // viz: pop
                if (sz == 0) {
                    best = i + 1;  // viz: whole
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            out.append(longestBalancedPrefix(in.next())).append('\n');
        }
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

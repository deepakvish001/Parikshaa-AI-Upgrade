import java.io.*;
import java.util.*;

public class Main {
    // tokens are like "<poem>" (an opening tag) or "</poem>" (a closing tag).
    // Return "OK d" with d the deepest nesting, or "BAD i" with i the 1-based position of the
    // first mistake (tokens.length + 1 if some tags are still open at the end).
    static String checkTags(String[] tokens) {
        String[] st = new String[tokens.length];  // names of the open tags; st[sz - 1] is the newest
        int sz = 0;
        int depth = 0;  // the deepest nesting seen so far
        for (int k = 0; k < tokens.length; k++) {
            String tok = tokens[k];
            if (tok.charAt(1) != '/') {
                String name = tok.substring(1, tok.length() - 1);
                st[sz++] = name;
                depth = Math.max(depth, sz);  // viz: open
            } else {
                String name = tok.substring(2, tok.length() - 1);
                if (sz == 0 || !st[sz - 1].equals(name)) {
                    return "BAD " + (k + 1);  // viz: bad
                }
                sz--;  // viz: close
            }
        }
        if (sz > 0) {
            return "BAD " + (tokens.length + 1);  // viz: left
        }
        return "OK " + depth;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int m = in.nextInt();
            String[] tokens = new String[m];
            for (int i = 0; i < m; i++) tokens[i] = in.next();
            out.append(checkTags(tokens)).append('\n');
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

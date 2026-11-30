import java.io.*;
import java.util.*;

public class Main {
    static void collectSubsequences(String s, int i, StringBuilder cur, TreeSet<String> found) {
        // Base case: every letter is decided; cur spells one subsequence.
        if (i == s.length()) {
            if (cur.length() > 0) {  // the empty subsequence is not wanted
                found.add(cur.toString());  // a copy of cur; the set keeps one copy of each word
                int size = found.size();  // viz: leaf
            }
            return;
        }
        // Skip s.charAt(i), then take it. All calls share the one StringBuilder cur.
        collectSubsequences(s, i + 1, cur, found);
        cur.append(s.charAt(i));
        collectSubsequences(s, i + 1, cur, found);
        // Backtrack: remove the last character again.
        cur.deleteCharAt(cur.length() - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        TreeSet<String> found = new TreeSet<>();
        collectSubsequences(s, 0, new StringBuilder(), found);
        // A TreeSet<String> is ordered by compareTo, which is dictionary order.
        List<String> order = new ArrayList<>(found);  // viz: sorted
        StringBuilder out = new StringBuilder();
        for (String w : order) out.append(w).append('\n');
        out.append(order.size()).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

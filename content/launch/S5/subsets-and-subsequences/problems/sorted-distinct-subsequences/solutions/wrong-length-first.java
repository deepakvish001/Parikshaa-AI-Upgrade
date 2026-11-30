import java.io.*;
import java.util.*;

public class Main {
    static void collectSubsequences(String s, int i, StringBuilder cur, Set<String> found) {
        if (i == s.length()) {
            if (cur.length() > 0) found.add(cur.toString());
            return;
        }
        collectSubsequences(s, i + 1, cur, found);
        cur.append(s.charAt(i));
        collectSubsequences(s, i + 1, cur, found);
        cur.deleteCharAt(cur.length() - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        Set<String> found = new HashSet<>();
        collectSubsequences(s, 0, new StringBuilder(), found);
        List<String> order = new ArrayList<>(found);
        // Wrong: sorts shorter words first and only then by letters ("a", "b", "ab"),
        // but dictionary order compares letter by letter: "a" < "ab" < "b".
        order.sort((x, y) -> x.length() != y.length() ? x.length() - y.length() : x.compareTo(y));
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

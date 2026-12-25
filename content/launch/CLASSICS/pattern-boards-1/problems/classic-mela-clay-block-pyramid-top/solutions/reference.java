import java.io.*;
import java.util.*;

public class Main {
    static Map<String, String> above = new HashMap<>();
    static Set<String> failed = new HashSet<>();

    static boolean build(String row) {
        if (row.length() == 1) return true;
        if (failed.contains(row)) return false;
        if (place(row, 0, "")) return true;
        failed.add(row);
        return false;
    }

    static boolean place(String row, int i, String higher) {
        if (i + 1 == row.length()) return build(higher);
        for (char block : above.getOrDefault(row.substring(i, i + 2), "").toCharArray()) {
            if (place(row, i + 1, higher + block)) return true;  // viz: place
        }
        return false;
    }

    // rules are strings "xyz". Return true if a top of one block can be reached.
    static boolean canTop(String bottom, String[] rules) {
        for (String rule : rules) above.merge(rule.substring(0, 2), rule.substring(2), String::concat);
        return build(bottom);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String bottom = in.next();
        String[] rules = new String[in.nextInt()];
        for (int i = 0; i < rules.length; i++) rules[i] = in.next();
        System.out.println(canTop(bottom, rules) ? "YES" : "NO");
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

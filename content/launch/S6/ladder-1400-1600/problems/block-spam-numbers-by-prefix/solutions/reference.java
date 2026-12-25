import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest rules, or -1.
    static int fewestRules(String[] spam, String[] good, int m) {
        java.util.HashSet<String> taken = new java.util.HashSet<>();
        java.util.HashSet<String> rules = new java.util.HashSet<>();
        for (String number : good) {
            for (int length = 1; length <= number.length(); length++) taken.add(number.substring(0, length));
        }
        for (String number : spam) {
            int length = m;
            while (length <= number.length() && taken.contains(number.substring(0, length))) length++;
            if (length > number.length()) return -1;
            rules.add(number.substring(0, length));  // viz: spam
        }
        return rules.size();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int b = in.nextInt();
        int g = in.nextInt();
        int m = in.nextInt();
        String[] spam = new String[b];
        String[] good = new String[g];
        for (int i = 0; i < b; i++) spam[i] = in.next();
        for (int i = 0; i < g; i++) good[i] = in.next();
        System.out.println(fewestRules(spam, good, m));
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

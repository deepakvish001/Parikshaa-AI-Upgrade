import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the words are right, but the last line prints n! ("n tiles can be ordered in
    // n! ways"), which counts orders of the tiles, not distinct words, when letters repeat.
    static void buildArrangements(char[] a, boolean[] used, StringBuilder cur, StringBuilder out) {
        int n = a.length;
        if (cur.length() == n) {
            out.append(cur).append('\n');
            return;
        }
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            cur.append(a[i]);
            buildArrangements(a, used, cur, out);
            cur.setLength(cur.length() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        char[] a = in.next().toCharArray();
        Arrays.sort(a);
        StringBuilder out = new StringBuilder();
        buildArrangements(a, new boolean[a.length], new StringBuilder(), out);
        long fact = 1;
        for (int i = 2; i <= a.length; i++) fact *= i;
        out.append(fact).append('\n');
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

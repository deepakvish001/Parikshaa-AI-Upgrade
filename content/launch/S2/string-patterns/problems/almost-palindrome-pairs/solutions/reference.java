import java.io.*;
import java.util.*;

public class Main {
    // Each mirror pair (i, n - 1 - i) with i < n - 1 - i is looked at once. A pair whose two
    // letters differ needs exactly one change; a pair that matches needs none.
    static int countChanges(String w) {
        int changes = 0;
        int i = 0, j = w.length() - 1;
        while (i < j) {
            if (w.charAt(i) != w.charAt(j)) changes++;
            i++;
            j--;
        }
        return changes;
    }

    // The same walk, but now we repair each differing pair: the bigger letter becomes the
    // smaller one. That is one change per pair, and the smaller letter keeps the word as small
    // as possible in dictionary order. The middle letter of an odd word is never touched.
    static String fixWord(String w) {
        char[] s = w.toCharArray();
        int i = 0, j = s.length - 1;
        while (i < j) {
            if (s[i] != s[j]) {
                char small = (char) Math.min(s[i], s[j]);
                s[i] = small;
                s[j] = small;  // viz: fix
            }
            i++;
            j--;
        }
        return new String(s);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            String answer = countChanges(w) + " " + fixWord(w);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.next() (the next word) and in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

import java.io.*;
import java.util.*;

public class Main {
    // Return true if s[i .. j] reads the same both ways, using recursion (no loop, no reversed copy).
    // Base case: i >= j. Recursive case: if s[i] != s[j] the answer is false, else check isPal(s, i + 1, j - 1).
    static boolean isPal(String s, int i, int j) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            out.append(isPal(w, 0, w.length() - 1) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.next() for a word.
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

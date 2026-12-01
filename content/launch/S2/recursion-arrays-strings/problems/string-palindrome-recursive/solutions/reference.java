import java.io.*;
import java.util.*;

public class Main {
    // True if s[i .. j] reads the same both ways. Only the reference to s is passed; i and j change.
    static boolean isPal(String s, int i, int j) {
        // Base case: i >= j, zero or one letter is left, and that is always a palindrome.
        if (i >= j) {
            return true;  // viz: base
        }
        char leftCh = s.charAt(i);
        char rightCh = s.charAt(j);  // viz: pair
        if (leftCh != rightCh) {
            return false;  // viz: differ
        }
        // Leap of faith: the outer pair matches, so the answer is the answer for the inside part.
        return isPal(s, i + 1, j - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            boolean ok = isPal(w, 0, w.length() - 1);
            out.append(ok ? "YES" : "NO").append('\n');  // viz: print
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

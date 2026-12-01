import java.io.*;
import java.util.*;

public class Main {
    // Walk from the last index n - 1 down to index 0 and add each character to a new string.
    // A Java String cannot change, so we build the answer in a StringBuilder.
    static String reverseWord(String s) {
        int n = s.length();
        StringBuilder r = new StringBuilder();
        for (int i = n - 1; i >= 0; i--) {
            r.append(s.charAt(i));  // viz: take
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            String answer = reverseWord(s);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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

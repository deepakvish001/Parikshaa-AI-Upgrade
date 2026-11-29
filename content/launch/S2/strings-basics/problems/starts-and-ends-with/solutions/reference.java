import java.io.*;
import java.util.*;

public class Main {
    // A piece longer than the word can never fit, so check the length first.
    static boolean startsWith(String w, String p) {
        int n = w.length(), m = p.length();
        if (m > n) return false;
        return w.substring(0, m).equals(p);
    }

    // The last m characters of w start at index n - m.
    static boolean endsWith(String w, String p) {
        int n = w.length(), m = p.length();
        if (m > n) return false;
        return w.substring(n - m).equals(p);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next(), p = in.next();
            boolean atStart = startsWith(w, p);
            boolean atEnd = endsWith(w, p);  // viz: both
            String label;
            if (atStart && atEnd) label = "BOTH";
            else if (atStart) label = "START";
            else if (atEnd) label = "END";
            else label = "NONE";
            out.append(label).append('\n');  // viz: print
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

import java.io.*;
import java.util.*;

public class Main {
    // Return true if the word w starts with the piece p.
    static boolean startsWith(String w, String p) {
        // TODO: your code here
        return false;
    }

    // Return true if the word w ends with the piece p.
    static boolean endsWith(String w, String p) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next(), p = in.next();
            boolean a = startsWith(w, p), b = endsWith(w, p);
            out.append(a && b ? "BOTH" : a ? "START" : b ? "END" : "NONE").append('\n');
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

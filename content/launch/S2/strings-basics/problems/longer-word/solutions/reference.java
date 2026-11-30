import java.io.*;
import java.util.*;

public class Main {
    // The longer word wins. On equal length, the one that comes first in dictionary order wins.
    // compareTo is negative when a comes first; never compare strings with == or <.
    static String longerWord(String a, String b) {
        if (a.length() != b.length()) {
            if (a.length() > b.length()) return a;
            return b;
        }
        if (a.compareTo(b) < 0) return a;
        return b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next(), b = in.next();
            String answer = longerWord(a, b);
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

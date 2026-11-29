import java.io.*;
import java.util.*;

public class Main {
    // Return true if c is one of '0'..'9'.
    static boolean isDigitChar(char c) {
        // TODO: your code here
        return false;
    }

    // Return true if c is a letter, small or capital.
    static boolean isLetterChar(char c) {
        // TODO: your code here
        return false;
    }

    // Return "DIGITS", "LETTERS" or "MIXED" for the word w.
    static String kindOf(String w) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            out.append(kindOf(w)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() (one word), in.nextInt() or in.nextLong().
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

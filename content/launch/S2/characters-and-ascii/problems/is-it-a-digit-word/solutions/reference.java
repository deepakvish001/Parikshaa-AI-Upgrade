import java.io.*;
import java.util.*;

public class Main {
    static boolean isDigitChar(char c) {
        return c >= '0' && c <= '9';
    }

    // Both groups are letters: 'a'..'z' and 'A'..'Z'.
    static boolean isLetterChar(char c) {
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
    }

    // Count both kinds over the WHOLE word, then decide.
    static String kindOf(String w) {
        int digits = 0, letters = 0;
        for (int i = 0; i < w.length(); i++) {
            char c = w.charAt(i);
            if (isDigitChar(c)) digits++;
            else if (isLetterChar(c)) letters++;
        }
        int n = w.length();  // viz: count
        if (digits == n) return "DIGITS";
        if (letters == n) return "LETTERS";
        return "MIXED";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            String kind = kindOf(w);
            out.append(kind);  // viz: print
            out.append('\n');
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

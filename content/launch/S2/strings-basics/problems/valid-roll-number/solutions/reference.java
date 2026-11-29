import java.io.*;
import java.util.*;

public class Main {
    static boolean isDigitChar(char c) { return c >= '0' && c <= '9'; }

    static boolean isUpperChar(char c) { return c >= 'A' && c <= 'Z'; }

    // Rule 1 first: exactly 7 characters. Only then is it safe to read charAt(0) to charAt(6).
    static boolean isValidRoll(String s) {
        int n = s.length();
        if (n != 7) {
            return false;  // viz: length
        }
        for (int i = 0; i < 7; i++) {
            char c = s.charAt(i);
            boolean ok;
            if (i == 2 || i == 3) ok = isUpperChar(c);
            else ok = isDigitChar(c);
            if (!ok) {
                return false;  // viz: bad
            }
        }
        return true;  // viz: good
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            String answer = isValidRoll(s) ? "VALID" : "INVALID";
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

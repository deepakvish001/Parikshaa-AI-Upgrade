import java.io.*;
import java.util.*;

public class Main {
    // Return the repaired string.
    static String fixNotice(String s) {
        char[] letters = new char[s.length()];
        char[] digits = new char[s.length()];
        int nl = 0, nd = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= 'a' && c <= 'z') letters[nl++] = c;
            else if (c >= 'A' && c <= 'Z') letters[nl++] = (char) (c + 32);
            else if (c >= '0' && c <= '9') digits[nd++] = c;
        }
        char[] out = s.toCharArray();
        for (int i = 0; i < out.length; i++) {
            char c = out[i];
            if (c >= 'a' && c <= 'z') {
                out[i] = letters[--nl];  // viz: put
            } else if (c >= 'A' && c <= 'Z') {
                out[i] = (char) (letters[--nl] - 32);  // viz: cap
            } else if (c >= '0' && c <= '9') {
                out[i] = digits[--nd];  // viz: num
            }
        }
        return new String(out);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(fixNotice(s));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

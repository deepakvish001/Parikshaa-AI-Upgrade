import java.io.*;
import java.util.*;

// Wrong: checks the 10 digit positions before checking the length, so a short string such as
// 123456789 makes charAt(9) throw StringIndexOutOfBoundsException, and a long string with a letter
// near the start says NOT_DIGITS instead of LENGTH.
public class Main {
    static String checkPnr(String s) {
        for (int i = 0; i < 10; i++) {
            if (!Character.isDigit(s.charAt(i))) return "NOT_DIGITS";
        }
        if (s.length() != 10) return "LENGTH";
        int total = 0;
        for (int k = 0; k < 9; k++) total += s.charAt(k) - '0';
        if (total % 10 != s.charAt(9) - '0') return "CHECKSUM";
        return "VALID";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(checkPnr(in.next())).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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

import java.io.*;
import java.util.*;

public class Main {
    // The rules are checked in the order of the statement: length, then digits, then the checksum.
    static String checkPnr(String s) {
        if (s.length() != 10) return "LENGTH";
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c < '0' || c > '9') return "NOT_DIGITS";
        }
        int total = 0;
        for (int k = 0; k < 9; k++) total += s.charAt(k) - '0';
        if (total % 10 != s.charAt(9) - '0') {  // viz: sum
            return "CHECKSUM";
        }
        return "VALID";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String s = in.next();
            String verdict = checkPnr(s);
            out.append(verdict).append('\n');  // viz: verdict
        }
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

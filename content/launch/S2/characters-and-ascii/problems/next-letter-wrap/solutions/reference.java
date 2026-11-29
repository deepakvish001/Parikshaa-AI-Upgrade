import java.io.*;
import java.util.*;

public class Main {
    // Position 0..25, one step forward, and % 26 sends 'z' (25 + 1 = 26) back to 'a' (0).
    static char nextLetter(char c) {
        int pos = c - 'a';
        return (char) ('a' + (pos + 1) % 26);
    }

    static String shiftWord(String s) {
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            char d = nextLetter(c);
            res.append(d);  // viz: shift
        }
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(shiftWord(s));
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

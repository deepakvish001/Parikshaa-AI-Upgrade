import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the second loop runs i < 25, so box 25 ('z') is never checked
    // and a missing 'z' is never printed.
    static String missingLetters(String s) {
        boolean[] seen = new boolean[26];
        for (int i = 0; i < s.length(); i++) seen[s.charAt(i) - 'a'] = true;
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < 25; i++) {
            if (!seen[i]) res.append((char) ('a' + i));
        }
        if (res.length() == 0) return "NONE";
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(missingLetters(s));
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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

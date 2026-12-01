import java.io.*;
import java.util.*;

public class Main {
    // seen[i] is true once the letter 'a' + i shows up in the word.
    static String missingLetters(String s) {
        boolean[] seen = new boolean[26];
        for (int i = 0; i < s.length(); i++) seen[s.charAt(i) - 'a'] = true;
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < 26; i++) {
            if (!seen[i]) {
                char letter = (char) ('a' + i);
                res.append(letter);  // viz: miss
            }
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

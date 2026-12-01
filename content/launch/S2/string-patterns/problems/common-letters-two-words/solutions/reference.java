import java.io.*;
import java.util.*;

public class Main {
    // Two boxes of 26: inA[c] says "letter c is somewhere in a", inB[c] the same for b.
    // Repeats only set a box to true again. Then walk c from 0 to 25, so the answer comes out
    // in a-z order with every letter once.
    static String commonLetters(String a, String b) {
        boolean[] inA = new boolean[26], inB = new boolean[26];
        for (int i = 0; i < a.length(); i++) inA[a.charAt(i) - 'a'] = true;
        for (int i = 0; i < b.length(); i++) inB[b.charAt(i) - 'a'] = true;
        StringBuilder r = new StringBuilder();
        for (int c = 0; c < 26; c++) {
            if (inA[c] && inB[c]) {
                r.append((char) ('a' + c));  // viz: both
            }
        }
        if (r.length() == 0) return "NONE";
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next();
            String b = in.next();
            String answer = commonLetters(a, b);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.next() (the next word) and in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

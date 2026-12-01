import java.io.*;
import java.util.*;

public class Main {
    // Runs with i and j: j walks to the end of the run that starts at i.
    static void encode(String word, StringBuilder parts) {
        int i = 0;
        while (i < word.length()) {
            int j = i;
            while (j < word.length() && word.charAt(j) == word.charAt(i)) j++;
            int run = j - i;
            parts.append(word.charAt(i));
            if (run > 1) parts.append(run);  // viz: run
            i = j;
        }
    }

    // Read a letter, then all the digits after it as one number; no digits means 1.
    static void decode(String code, StringBuilder parts) {
        int i = 0;
        while (i < code.length()) {
            char letter = code.charAt(i);
            i++;
            int num = 0;
            while (i < code.length() && code.charAt(i) >= '0' && code.charAt(i) <= '9') {
                num = num * 10 + (code.charAt(i) - '0');
                i++;
            }
            if (num == 0) num = 1;
            for (int r = 0; r < num; r++) parts.append(letter);  // viz: piece
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String op = in.next();
            String text = in.next();
            if (op.equals("E")) encode(text, out);
            else decode(text, out);
            out.append('\n');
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

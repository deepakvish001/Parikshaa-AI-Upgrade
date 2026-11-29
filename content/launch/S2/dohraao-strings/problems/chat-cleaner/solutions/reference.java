import java.io.*;
import java.util.*;

public class Main {
    // Only 'A'..'Z' change; digits and punctuation stay as they are.
    static String lowerWord(String w) {
        StringBuilder b = new StringBuilder(w.length());
        for (int i = 0; i < w.length(); i++) {
            char c = w.charAt(i);
            if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
            b.append(c);
        }
        return b.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        StringTokenizer words = new StringTokenizer(line, " ");  // any run of spaces is one gap
        StringBuilder out = new StringBuilder();
        boolean first = true;
        while (words.hasMoreTokens()) {
            String piece = lowerWord(words.nextToken());
            if (!first) out.append(' ');
            out.append(piece);  // viz: word
            first = false;
        }
        System.out.println(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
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

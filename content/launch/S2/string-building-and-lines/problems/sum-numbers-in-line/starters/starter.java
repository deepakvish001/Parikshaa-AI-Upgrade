import java.io.*;
import java.util.*;

public class Main {
    // line is one whole line of words separated by single spaces, like "room b12 has 4 beds".
    // Return the sum of the words that are numbers (every character a digit). "b12" and
    // "12b" are words, not numbers. A line with no numbers gives 0.
    // Tip: a StringTokenizer visits every word; Long.parseLong(w) reads a 64-bit number.
    // The sum can pass 2147483647, so keep it in a long.
    static long lineTotal(String line) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String line = in.nextLine();
            out.append(lineTotal(line)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast: in.nextInt() / in.nextLong() give the next number, in.nextLine() one whole line.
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

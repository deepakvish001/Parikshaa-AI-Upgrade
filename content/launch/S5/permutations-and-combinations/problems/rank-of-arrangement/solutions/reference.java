import java.io.*;
import java.util.*;

public class Main {
    // word[from..] has different letters. Returns the position (counting from 1) of
    // word[from..] in the dictionary-order list of all arrangements of its letters.
    // fact[m] = m! fits in a long for m <= 20, and so does the rank.
    static long rankOf(String word, int from, long[] fact) {
        int m = word.length() - from;
        if (m == 0) {
            return 1;  // viz: base
        }
        int smaller = 0;
        for (int j = from + 1; j < word.length(); j++) {
            if (word.charAt(j) < word.charAt(from)) smaller++;
        }
        long below = smaller * fact[m - 1];  // viz: count
        return below + rankOf(word, from + 1, fact);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] fact = new long[21];
        fact[0] = 1;
        for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) out.append(rankOf(in.next(), 0, fact)).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

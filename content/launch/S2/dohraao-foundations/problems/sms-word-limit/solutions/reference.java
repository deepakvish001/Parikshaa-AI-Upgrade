import java.io.*;
import java.util.*;

public class Main {
    static final int LIMIT = 160;

    // Greedy: keep adding words to the current part; a word that does not fit (with its joining space) starts a new part.
    static int countParts(String[] words) {
        int parts = 1;
        int length = words[0].length();
        for (int i = 1; i < words.length; i++) {
            int w = words[i].length();
            if (length + 1 + w <= LIMIT) {
                length += 1 + w;
            } else {
                length = w;
                parts++;  // viz: new
            }
        }
        return parts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String[] words = in.nextLine().trim().split(" ");
            int answer = countParts(words);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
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

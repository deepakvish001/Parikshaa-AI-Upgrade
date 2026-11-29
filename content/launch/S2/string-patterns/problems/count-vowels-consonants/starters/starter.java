import java.io.*;
import java.util.*;

public class Main {
    // Return true if the letter c is a, e, i, o or u, small or capital.
    static boolean isVowel(char c) {
        // TODO: your code here
        return false;
    }

    // Return how many letters of w are vowels. Tip: use isVowel.
    static int countVowels(String w) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            int v = countVowels(w);
            out.append(v).append(' ').append(w.length() - v).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() for a number and in.next() for one word.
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

import java.io.*;
import java.util.*;

public class Main {
    // Return how many times c appears in s[i ..], using recursion (no loop).
    // Base case: i == n, the count is 0. Recursive case: (s.charAt(i) == c ? 1 : 0) + countFrom(s, i + 1, c).
    static int countFrom(String s, int i, char c) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            char c = in.next().charAt(0);
            out.append(countFrom(w, 0, c)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.next() for a word.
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

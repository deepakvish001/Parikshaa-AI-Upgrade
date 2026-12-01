import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest number of single-letter changes that make w a palindrome.
    static int countChanges(String w) {
        // TODO: your code here
        return 0;
    }

    // Return the smallest palindrome in dictionary order that you can get from w
    // with exactly countChanges(w) changes.
    static String fixWord(String w) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            out.append(countChanges(w) + " " + fixWord(w)).append('\n');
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

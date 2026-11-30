import java.io.*;
import java.util.*;

public class Main {
    // Return the run-length form of s: every run of equal letters becomes the letter and then
    // the length of the run, like ddddffs -> d4f2s1. A length can have several digits.
    static String compress(String s) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            out.append(compress(s)).append('\n');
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

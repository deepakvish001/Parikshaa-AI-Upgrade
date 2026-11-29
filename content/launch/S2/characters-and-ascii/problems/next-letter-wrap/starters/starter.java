import java.io.*;
import java.util.*;

public class Main {
    // Return the letter after c. After 'z' comes 'a'.
    static char nextLetter(char c) {
        // TODO: your code here
        return c;
    }

    // Return a new word where every letter of s is replaced by nextLetter of it.
    static String shiftWord(String s) {
        StringBuilder res = new StringBuilder();
        // TODO: your code here
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(shiftWord(s));
    }
}

// Reads input fast. You only call in.next() (one word), in.nextInt() or in.nextLong().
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

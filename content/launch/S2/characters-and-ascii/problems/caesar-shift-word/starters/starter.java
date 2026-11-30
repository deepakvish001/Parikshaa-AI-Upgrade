import java.io.*;
import java.util.*;

public class Main {
    // Return the word s with every letter moved k places forward ('z' goes round to 'a').
    static String shiftWord(String s, int k) {
        StringBuilder res = new StringBuilder();
        // TODO: your code here
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int k = in.nextInt();
        System.out.println(shiftWord(s, k));
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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

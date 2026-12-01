import java.io.*;
import java.util.*;

public class Main {
    // Return c with its case flipped if it is a letter; return any other character unchanged.
    static char flipLetter(char c) {
        // TODO: your code here
        return c;
    }

    // Return a new line where every character of s goes through flipLetter.
    static String flipLine(String s) {
        StringBuilder res = new StringBuilder();
        // TODO: your code here
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.nextLine();
        System.out.println(flipLine(s));
    }
}

// Reads input fast. Here you only call in.nextLine() (the whole line, spaces included).
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException { return br.readLine(); }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

import java.io.*;
import java.util.*;

public class Main {
    // Add two numbers given as digit strings. They can have 30 digits: too big for long.
    static String addStrings(String a, String b) {
        // TODO: your code here
        return "";
    }

    // a and b are the last two numbers; the rest of s starts at pos. The next number must be a + b.
    // Add the numbers you match to parts. Return true when the whole string is used.
    static boolean follows(String a, String b, int pos, String s, List<String> parts) {
        // TODO: your code here
        return false;
    }

    // Return the numbers of the first good split (shortest first number, then shortest second), or null.
    static List<String> findSplit(String s) {
        // TODO: your code here
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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

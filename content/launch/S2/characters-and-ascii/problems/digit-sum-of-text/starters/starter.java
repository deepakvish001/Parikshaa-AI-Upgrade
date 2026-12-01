import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the digits in s ('7' is worth 7).
    static int digitSum(String s) {
        // TODO: your code here
        return 0;
    }

    // Return how many characters of s are letters (capital or small).
    static int letterCount(String s) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(digitSum(s) + " " + letterCount(s));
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

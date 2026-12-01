import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of a and b, two non-negative numbers given as digit strings
    // (up to 10^5 digits, maybe with leading zeros), with no leading zeros ("0" for zero).
    // Add digit by digit from the right with a carry; they do not fit in long.
    static String addStrings(String a, String b) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next();
            String b = in.next();
            out.append(addStrings(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() and in.next(), which returns the next word.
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

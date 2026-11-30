import java.io.*;
import java.util.*;

public class Main {
    // s is a string of 1 to 18 digits, maybe with leading zeros, like "000250".
    // Return "<number> <number times 2>" with no leading zeros, like "250 500".
    // A string of only zeros is the number 0. Use Long.parseLong (64-bit) and String.valueOf.
    static String cleanAndDouble(String s) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            out.append(cleanAndDouble(s)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast: in.nextInt() / in.nextLong() give the next number, in.nextLine() one whole line.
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

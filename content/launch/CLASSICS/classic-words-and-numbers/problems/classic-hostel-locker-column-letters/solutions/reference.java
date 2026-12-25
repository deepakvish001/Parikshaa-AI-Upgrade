import java.io.*;
import java.util.*;

public class Main {
    // A number becomes letters and letters become a number, returned as a string.
    static String convert(String token) {
        if (Character.isDigit(token.charAt(0))) {
            long left = Long.parseLong(token);
            StringBuilder out = new StringBuilder();
            while (left > 0) {
                left--;
                out.append((char) ('A' + left % 26));  // viz: letter
                left /= 26;
            }
            return out.reverse().toString();
        }
        long value = 0;
        for (int i = 0; i < token.length(); i++) {
            value = value * 26 + (token.charAt(i) - 'A' + 1);  // viz: digit
        }
        return Long.toString(value);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder all = new StringBuilder();
        while (q-- > 0) all.append(convert(in.next())).append('\n');
        System.out.print(all);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

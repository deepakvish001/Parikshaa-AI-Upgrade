import java.io.*;
import java.util.*;

public class Main {
    static final String DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    // code is written in base a. Return the same number written in base b.
    static String changeBase(String code, int a, int b) {
        long value = 0;
        for (char ch : code.toCharArray()) {
            value = value * a + DIGITS.indexOf(ch);  // viz: read
        }
        StringBuilder out = new StringBuilder();
        while (value > 0) {
            out.append(DIGITS.charAt((int) (value % b)));  // viz: write
            value /= b;
        }
        return out.length() == 0 ? "0" : out.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder all = new StringBuilder();
        while (q-- > 0) {
            int a = in.nextInt();
            int b = in.nextInt();
            all.append(changeBase(in.next(), a, b)).append('\n');
        }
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

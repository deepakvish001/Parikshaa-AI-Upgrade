import java.io.*;
import java.util.*;

public class Main {
    static final String DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    // p/q in base b, exactly k digits after the point, cut off and not rounded.
    static String boardText(long p, long q, int b, int k) {
        long whole = p / q;
        StringBuilder head = new StringBuilder();
        head.append(DIGITS.charAt((int) (whole % b)));
        while (whole >= b) {
            whole /= b;
            head.append(DIGITS.charAt((int) (whole % b)));
        }
        head.reverse().append('.');
        long r = p % q;
        for (int i = 0; i < k; i++) {
            r *= b;
            head.append(DIGITS.charAt((int) (r / q)));  // viz: digit
            r %= q;
        }
        return head.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        long q = in.nextLong();
        int b = in.nextInt();
        int k = in.nextInt();
        System.out.println(boardText(p, q, b, k));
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

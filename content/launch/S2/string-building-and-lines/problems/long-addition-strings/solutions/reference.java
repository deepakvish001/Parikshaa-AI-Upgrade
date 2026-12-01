import java.io.*;
import java.util.*;

public class Main {
    // Add two numbers given as digit strings, from the right, with a carry.
    // r holds the digits of the sum in reverse order; it is cut and reversed once at the end.
    static String addStrings(String a, String b) {
        int i = a.length() - 1;
        int j = b.length() - 1;
        int carry = 0;
        StringBuilder r = new StringBuilder();
        while (i >= 0 || j >= 0 || carry > 0) {
            int d = carry;
            if (i >= 0) {
                d += a.charAt(i) - '0';
                i--;
            }
            if (j >= 0) {
                d += b.charAt(j) - '0';
                j--;
            }
            r.append((char) ('0' + d % 10));  // viz: digit
            carry = d / 10;
        }
        int end = r.length();
        while (end > 1 && r.charAt(end - 1) == '0') end--;
        r.setLength(end);
        return r.reverse().toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next();
            String b = in.next();
            String answer = addStrings(a, b);
            out.append(answer).append('\n');  // viz: print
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

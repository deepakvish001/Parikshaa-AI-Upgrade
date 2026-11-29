import java.io.*;
import java.util.*;

public class Main {
    // The ticket is text: add the value of every digit character.
    static long textDigitSum(String ticket) {
        long total = 0;
        for (int i = 0; i < ticket.length(); i++) total += ticket.charAt(i) - '0';
        return total;
    }

    // Recursion on a number: last digit + digit sum of the rest.
    static long digitSum(long n) {
        if (n < 10) return n;
        return n % 10 + digitSum(n / 10);
    }

    static long digitalRoot(long n) {
        if (n < 10) return n;  // base case: one digit left
        long s = digitSum(n);  // viz: again
        return digitalRoot(s);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String ticket = in.next();
            long total = textDigitSum(ticket);  // viz: sum
            long answer = digitalRoot(total);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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

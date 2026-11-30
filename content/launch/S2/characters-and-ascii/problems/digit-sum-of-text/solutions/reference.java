import java.io.*;
import java.util.*;

public class Main {
    // The digit character c is worth c - '0', not its code.
    static int digitSum(String s) {
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= '0' && c <= '9') {
                int d = c - '0';
                total += d;  // viz: digit
            }
        }
        return total;
    }

    static int letterCount(String s) {
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
                count++;  // viz: letter
            }
        }
        return count;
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

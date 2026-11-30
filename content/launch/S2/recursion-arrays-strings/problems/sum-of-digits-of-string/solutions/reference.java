import java.io.*;
import java.util.*;

public class Main {
    // s is passed by reference: no copy and no substring, only the index i moves.
    static int digitSum(String s, int i) {
        // Base case: past the last character, nothing is left to add.
        if (i == s.length()) {
            return 0;  // viz: base
        }
        // One character to one digit: '7' - '0' = 7. Never the character code itself.
        int digit = s.charAt(i) - '0';
        // Leap of faith: digitSum(s, i + 1) is the sum of s[i+1..].
        int rest = digitSum(s, i + 1);
        int total = digit + rest;  // viz: add
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            int answer = digitSum(s, 0);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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

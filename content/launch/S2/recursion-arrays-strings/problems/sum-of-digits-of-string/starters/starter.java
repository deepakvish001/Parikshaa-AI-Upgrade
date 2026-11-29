import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the digits s[i], s[i+1], ..., s[s.length() - 1], using recursion (no loop).
    // Base case: i == s.length(), nothing left. One character to its digit: s.charAt(i) - '0'.
    static int digitSum(String s, int i) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            out.append(digitSum(s, 0)).append('\n');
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

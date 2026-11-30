import java.io.*;
import java.util.*;

public class Main {
    // Take digits off the end of n one by one and put them on the end of rev.
    // rev can reach about 10^10, so it must be long.
    static long reverseNumber(long n) {
        long rev = 0;
        while (n > 0) {
            long digit = n % 10;
            rev = rev * 10 + digit;  // viz: build
            n /= 10;
        }
        return rev;
    }

    // A mirror number reads the same both ways: its reverse is itself.
    static boolean isMirror(long n) {
        return reverseNumber(n) == n;
    }

    // One test case: read one pass number, print YES or NO.
    static void solve(In in, StringBuilder out) throws IOException {
        long n = in.nextLong();
        String answer = isMirror(n) ? "YES" : "NO";
        out.append(answer).append('\n');  // viz: print
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in, out);
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

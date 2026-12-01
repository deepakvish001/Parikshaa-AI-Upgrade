import java.io.*;
import java.util.*;

public class Main {
    static boolean isPowerOfTwo(long n) {
        // Base case 1: one team left is the champion, and 1 = 2^0.
        if (n == 1) {
            return true;  // viz: one
        }
        // Base case 2: an odd number of teams (more than 1) cannot be paired.
        if (n % 2 == 1) {
            return false;  // viz: odd
        }
        // Recursive case: n is even, so the next round has n / 2 teams.
        long half = n / 2;  // viz: halve
        return isPowerOfTwo(half);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            String answer = isPowerOfTwo(n) ? "YES" : "NO";
            out.append(answer).append('\n');  // viz: print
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

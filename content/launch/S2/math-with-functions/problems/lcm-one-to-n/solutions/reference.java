import java.io.*;
import java.util.*;

public class Main {
    // Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Divide first, then multiply, so the middle value never passes the answer.
    static long lcmOf(long a, long b) {
        return a / gcdOf(a, b) * b;
    }

    static long lcmOneTo(int n) {
        long ans = 1;
        for (int i = 2; i <= n; i++) {
            ans = lcmOf(ans, i);  // viz: step
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long answer = lcmOneTo(n);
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

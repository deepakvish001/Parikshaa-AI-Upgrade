import java.io.*;
import java.util.*;

public class Main {
    // The largest answer is 5000 * 5001 / 2 = 12502500, so int is enough.
    static int sumTo(int n) {
        // Base case: the sum of no numbers is 0.
        if (n == 0) {
            return 0;  // viz: base
        }
        // Leap of faith: sumTo(n - 1) is 1 + 2 + ... + (n - 1). Add n to it.
        int rest = sumTo(n - 1);  // viz: back
        return rest + n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int answer = sumTo(n);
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

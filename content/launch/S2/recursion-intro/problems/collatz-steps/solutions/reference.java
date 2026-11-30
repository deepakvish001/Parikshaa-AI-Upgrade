import java.io.*;
import java.util.*;

public class Main {
    static int stepsToOne(long n) {
        // Base case: n is already 1, so no more steps are needed.
        if (n == 1) return 0;  // viz: base
        // One step of the rule. 3n + 1 can pass 2^31 (up to about 5.7 * 10^10), so n is long.
        long nxt;
        if (n % 2 == 0) nxt = n / 2;
        else nxt = 3 * n + 1;
        // Leap of faith: stepsToOne(nxt) counts the steps from nxt. This step adds 1.
        int rest = stepsToOne(nxt);
        int total = 1 + rest;  // viz: step
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(stepsToOne(n)).append('\n');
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

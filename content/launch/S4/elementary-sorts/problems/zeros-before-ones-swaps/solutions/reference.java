import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        long ones = 0;  // empty wagons (1s) seen so far, to the left
        long swaps = 0;  // up to 10^5 * 10^5 = 10^10: does not fit in an int
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '1') {
                ones++;  // viz: one
            } else {
                swaps += ones;  // viz: zero
            }
        }
        System.out.println(swaps);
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

import java.io.*;
import java.util.*;

public class Main {
    static long countBoxes(long n) {
        // Base case: a box of 1 laddoo is not split. It is the only box.
        if (n == 1) {
            long total = 1;  // viz: base
            return total;
        }
        // Leap of faith: countBoxes(a) = 2a - 1 and countBoxes(b) = 2b - 1 for the two halves.
        // 1 + (2a - 1) + (2b - 1) = 2(a + b) - 1 = 2n - 1. It can reach 3999999999, so long.
        long total = 2 * n - 1;  // viz: formula
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(countBoxes(n)).append('\n');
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

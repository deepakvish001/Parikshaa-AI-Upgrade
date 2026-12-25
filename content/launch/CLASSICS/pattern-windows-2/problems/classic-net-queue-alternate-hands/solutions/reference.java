import java.io.*;
import java.util.*;

public class Main {
    // line is a string of '0' and '1'. Return the smallest cost.
    static int minSwaps(String line) {
        int n = line.length();
        int wrong = 0, best = n;
        for (int i = 0; i < 2 * n; i++) {
            if (line.charAt(i % n) - '0' != i % 2) wrong++;  // viz: enter
            if (i >= n && line.charAt(i - n) - '0' != (i - n) % 2) wrong--;
            if (i >= n - 1) best = Math.min(best, Math.min(wrong, n - wrong));
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.next();
        System.out.println(minSwaps(line));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

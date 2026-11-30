import java.io.*;
import java.util.*;

public class Main {
    // At most about 1.7 * 10^6 leaves for one n, so int is enough. The depth is at most 28.
    static int countLeaves(int n) {
        // Base case: a group of 0 or 1 students cannot split. It is one leaf.
        if (n <= 1) return 1;  // viz: leaf
        // Leap of faith: countLeaves(m) gives the leaves under a group of m.
        // This group's leaves are the leaves of its two parts.
        int half = countLeaves(n / 2);
        int third = countLeaves(n / 3);
        int total = half + third;  // viz: join
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            out.append(countLeaves(n)).append('\n');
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

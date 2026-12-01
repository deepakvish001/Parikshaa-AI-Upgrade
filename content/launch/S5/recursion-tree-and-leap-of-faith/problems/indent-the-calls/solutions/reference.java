import java.io.*;
import java.util.*;

public class Main {
    static int walk(int n, int depth, StringBuilder lines) {
        // This call starts: print it, 2 spaces for every level above it.
        lines.append("  ".repeat(depth)).append("walk(").append(n).append(")\n");  // viz: visit
        // Base case: walk(0) and walk(1) are leaves. They count only themselves.
        if (n < 2) {
            int total = 1;  // viz: leaf
            return total;
        }
        // Leap of faith: each child prints its whole subtree and returns its number of calls.
        int left = walk(n - 1, depth + 1, lines);
        int right = walk(n - 2, depth + 1, lines);
        int total = 1 + left + right;  // viz: combine
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder lines = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int calls = walk(n, 0, lines);
            lines.append("calls: ").append(calls).append('\n');
        }
        System.out.print(lines);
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

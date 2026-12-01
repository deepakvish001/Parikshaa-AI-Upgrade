import java.io.*;
import java.util.*;

public class Main {
    static int markAt(int k, long p) {
        // R(k) = R(k - 1), k, R(k - 1). Its middle is at position 2^(k - 1).
        // 1L: a plain 1 is an int, and 1 << 59 does not fit in an int.
        long middle = 1L << (k - 1);
        // Base case: p is the middle mark. For k = 1 the only position is the middle.
        if (p == middle) {
            int ans = k;  // viz: middle
            return ans;
        }
        // Leap of faith: markAt(k - 1, ...) is right for the smaller ruler.
        int ans;
        if (p < middle) {
            // The left copy of R(k - 1) starts at position 1: the same position.
            ans = markAt(k - 1, p);  // viz: left
        } else {
            // The right copy starts just after the middle: position p - middle in it.
            ans = markAt(k - 1, p - middle);  // viz: right
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            long p = in.nextLong();
            out.append(markAt(k, p)).append('\n');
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

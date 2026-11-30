import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_N = 85;
    // treeSize[m] = how many calls walk(m) makes, itself included.
    // treeSize[85] is about 8.4 * 10^17: it needs long (it passes 2^31 from m = 44).
    static long[] treeSize = new long[MAX_N + 1];

    static int kthCall(int n, long k) {
        // Call number 1 of walk(n) is walk(n) itself.
        if (k == 1) return n;  // viz: found
        // Skip the root. Now k - 1 counts calls inside the two children.
        long left = treeSize[n - 1];
        int res;
        if (k - 1 <= left) {
            // Leap of faith: the answer is call number k - 1 of walk(n - 1).
            res = kthCall(n - 1, k - 1);  // viz: left
        } else {
            // The whole left subtree comes first; count past it into walk(n - 2).
            res = kthCall(n - 2, k - 1 - left);  // viz: right
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        treeSize[0] = 1;
        treeSize[1] = 1;
        for (int m = 2; m <= MAX_N; m++) treeSize[m] = 1 + treeSize[m - 1] + treeSize[m - 2];
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            out.append(kthCall(n, k)).append('\n');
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

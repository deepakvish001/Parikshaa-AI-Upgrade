import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the student behind student i (0 = none); students are 1..n.
    // slow moves one student per round, fast moves two.
    static int middleNode(int[] nxt, int head) {
        int slow = head;
        int fast = head;  // viz: start
        // Both checks are needed before the jump of two: fast must exist, and so must the one behind it.
        while (fast != 0 && nxt[fast] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: move
        }
        // fast fell off the end (odd n: it stands on the last student; even n: it is 0).
        return slow;  // viz: found
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] val = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            out.append(val[middleNode(nxt, head)]).append('\n');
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

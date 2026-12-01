import java.io.*;
import java.util.*;

public class Main {
    // marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
    // Two spare slots are dummy fronts: n + 1 for the "below x" pile, n + 2 for the rest.
    static int partitionCopies(int[] marks, int[] nxt, int head, int x) {
        int n = nxt.length - 3;
        int lowDummy = n + 1, highDummy = n + 2;
        int lowTail = lowDummy, highTail = highDummy;
        int cur = head;
        while (cur != 0) {
            if (marks[cur] < x) {
                nxt[lowTail] = cur;
                lowTail = cur;  // viz: low
            } else {
                nxt[highTail] = cur;
                highTail = cur;  // viz: high
            }
            cur = nxt[cur];
        }
        // Cut the second pile, or its last copy would still point into the old order.
        nxt[highTail] = 0;
        nxt[lowTail] = nxt[highDummy];  // viz: join
        return nxt[lowDummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), x = in.nextInt();
            int[] marks = new int[n + 3], nxt = new int[n + 3];
            for (int i = 1; i <= n; i++) marks[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = partitionCopies(marks, nxt, head, x);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
            }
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

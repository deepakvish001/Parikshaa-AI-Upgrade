import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the student behind student i (0 = none); students are 1..n.
    // Two spare slots are dummy fronts: n + 1 for the odd line, n + 2 for the even line.
    static int regroup(int[] nxt, int head) {
        int n = nxt.length - 3;
        int oddDummy = n + 1, evenDummy = n + 2;
        int oddTail = oddDummy, evenTail = evenDummy;
        int cur = head, pos = 1;
        while (cur != 0) {
            if (pos % 2 == 1) {
                nxt[oddTail] = cur;
                oddTail = cur;  // viz: odd
            } else {
                nxt[evenTail] = cur;
                evenTail = cur;  // viz: even
            }
            cur = nxt[cur];
            pos++;
        }
        // Cut the even line, or its last student would still point into the old line.
        nxt[evenTail] = 0;
        nxt[oddTail] = nxt[evenDummy];  // viz: join
        return nxt[oddDummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] val = new int[n + 3], nxt = new int[n + 3];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = regroup(nxt, head);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(val[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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

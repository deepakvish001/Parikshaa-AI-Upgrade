import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the next node of node i; node 0 is null.
    // The last slot of nxt is a spare node: a dummy in front of the head.
    static int deleteAt(int[] nxt, int head, int p) {
        int dummy = nxt.length - 1;
        nxt[dummy] = head;
        int prev = dummy;
        // Walk p - 1 steps: prev stops on the node just before position p.
        for (int s = 0; s < p - 1; s++) {
            prev = nxt[prev];  // viz: step
        }
        int gone = nxt[prev];
        nxt[prev] = nxt[gone];  // viz: unlink
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), q = in.nextInt();
            int[] val = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) {
                val[i] = in.nextInt();
                nxt[i] = (i < n) ? i + 1 : 0;
            }
            int head = 1;
            for (int j = 0; j < q; j++) head = deleteAt(nxt, head, in.nextInt());
            if (head == 0) {
                out.append("EMPTY\n");
                continue;
            }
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

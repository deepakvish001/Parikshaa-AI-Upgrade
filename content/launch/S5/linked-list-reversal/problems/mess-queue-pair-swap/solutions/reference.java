import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and serves as a dummy
    // node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
    // return the new head. A last student without a partner stays where he is.
    static int swapPairs(int[] nxt, int n, int head) {
        int dummy = n + 1;
        nxt[dummy] = head;
        int tail = dummy;  // the last student of the part that is already done
        while (nxt[tail] != 0 && nxt[nxt[tail]] != 0) {
            int a = nxt[tail];
            int b = nxt[a];
            int after = nxt[b];  // save the rest of the queue before any arrow changes
            nxt[tail] = b;  // viz: swap
            nxt[b] = a;
            nxt[a] = after;
            tail = a;
        }
        return nxt[dummy];  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] v = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) v[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = swapPairs(nxt, n, head);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(v[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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

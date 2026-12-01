import java.io.*;
import java.util.*;

public class Main {
    // tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none).
    // Index nxt.length - 1 is a spare slot: a dummy packet in front of the merged route.
    static int mergeRoutes(int[] tm, int[] nxt, int a, int b) {
        int dummy = nxt.length - 1;
        int tail = dummy;
        while (a != 0 && b != 0) {
            if (tm[a] <= tm[b]) {
                // <= sends route A first on equal times.
                nxt[tail] = a;
                tail = a;
                a = nxt[a];  // viz: take-a
            } else {
                nxt[tail] = b;
                tail = b;
                b = nxt[b];  // viz: take-b
            }
        }
        // One route is empty: hang the rest of the other one behind tail in one step.
        nxt[tail] = a != 0 ? a : b;  // viz: rest
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[] tm = new int[n + 2], nxt = new int[n + 2];
        for (int i = 1; i <= n; i++) tm[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int head = mergeRoutes(tm, nxt, a, b);
        StringBuilder out = new StringBuilder();
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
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

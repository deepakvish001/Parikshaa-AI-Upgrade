import java.io.*;
import java.util.*;

public class Main {
    // The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none). The arrays have
    // room for 2n + 1 nodes. Make a deep copy as nodes n+1..2n: the k-th card of the list
    // (k = 0 for the head) becomes node n + 1 + k. Every arrow of the copy must point into the copy.
    static void copyRoster(int n, int head, int[] val, int[] nxt, int[] bud) {
        int[] newId = new int[n + 1];
        // Pass 1: walk the list once and give every card the id of its copy.
        // newId works as the map "old node -> its copy" (0 stays 0: none maps to none).
        int k = 0;
        for (int p = head; p != 0; p = nxt[p]) {
            int copy = n + 1 + k;
            newId[p] = copy;  // viz: make
            k++;
        }
        // Pass 2: fill each copy with the value and the translated next and buddy arrows.
        for (int p = head; p != 0; p = nxt[p]) {
            int copy = newId[p];
            val[copy] = val[p];
            nxt[copy] = newId[nxt[p]];
            bud[copy] = newId[bud[p]];  // viz: link
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), head = in.nextInt();
        int[] val = new int[2 * n + 1], nxt = new int[2 * n + 1], bud = new int[2 * n + 1];
        for (int i = 1; i <= n; i++) val[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        for (int i = 1; i <= n; i++) bud[i] = in.nextInt();
        copyRoster(n, head, val, nxt, bud);
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            int x = in.nextInt();
            if (op.equals("val")) out.append(val[x]).append('\n');
            else if (op.equals("bud")) out.append(bud[x]).append('\n');
            else if (op.equals("nxt")) out.append(nxt[x]).append('\n');
            else if (op.equals("setval")) val[x] = in.nextInt();
            else bud[x] = in.nextInt();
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

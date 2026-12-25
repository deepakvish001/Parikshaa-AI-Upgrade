import java.io.*;
import java.util.*;

public class Main {
    // prv[i] and nxt[i] are the links of node i, 0 means none. Return the new front.
    static int reverseList(int head, int[] prv, int[] nxt) {
        int newHead = 0;
        int cur = head;
        while (cur != 0) {
            int t = prv[cur];
            prv[cur] = nxt[cur];
            nxt[cur] = t;  // viz: swap
            newHead = cur;
            cur = nxt[cur];
        }
        return newHead;
    }

    static void walk(int at, int[] links, int[] roll) {
        int n = roll.length - 1;
        StringBuilder out = new StringBuilder();
        for (int seen = 0; at != 0 && seen < n; seen++) {
            if (seen > 0) out.append(' ');
            out.append(roll[at]);
            at = links[at];
        }
        System.out.println(out);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] roll = new int[n + 1];
        int[] prv = new int[n + 1];
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            roll[i] = in.nextInt();
            prv[i] = i - 1;
            nxt[i] = i < n ? i + 1 : 0;
        }
        int head = reverseList(1, prv, nxt);
        walk(head, nxt, roll);
        walk(1, prv, roll);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

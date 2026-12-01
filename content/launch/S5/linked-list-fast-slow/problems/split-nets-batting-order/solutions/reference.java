import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the player after player i (0 = none); players are 1..n.
    // Cuts the order after the first half (which gets the extra player when n is odd)
    // and returns the first player of the second half (0 if it is empty).
    static int splitHalves(int[] nxt, int head) {
        int slow = head;
        int fast = head;  // viz: start
        // First-middle loop: slow stops on the LAST player of the first half.
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: move
        }
        int second = nxt[slow];
        nxt[slow] = 0;  // viz: cut
        return second;
    }

    static void printHalf(int[] val, int[] nxt, int cur, StringBuilder out) {
        if (cur == 0) {
            out.append("empty\n");
            return;
        }
        for (; cur != 0; cur = nxt[cur]) {
            out.append(val[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
        }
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
            int second = splitHalves(nxt, head);
            printHalf(val, nxt, head, out);
            printHalf(val, nxt, second, out);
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

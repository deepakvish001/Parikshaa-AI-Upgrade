import java.io.*;
import java.util.*;

public class Main {
    // Reverse the k cards that begin at start. The old start, now last of the run, is joined to the card
    // that followed the run, so the chain stays whole. Returns the new first card of the run.
    static int reverseRun(int[] nxt, int start, int k) {
        int prev = 0, cur = start;
        for (int step = 0; step < k; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[start] = cur;
        return prev;
    }

    // Look at the `length` cards from `start`. Return the first offset t whose letter differs from the
    // letter at offset length - 1 - t, or -1 if the window reads the same both ways.
    // The back half is reversed to walk it forwards, and reversed again before returning.
    static int firstMismatch(int[] nxt, char[] ch, int start, int length) {
        int half = length / 2;
        if (half == 0) return -1;
        int pre = start;
        for (int step = 0; step < length - half - 1; step++) pre = nxt[pre];  // pre = last card of the front part
        int back = reverseRun(nxt, nxt[pre], half);
        int res = -1;
        int p = start, q = back;
        for (int t = 0; t < half; t++) {
            if (ch[p] != ch[q]) {
                res = t;
                break;
            }
            p = nxt[p];
            q = nxt[q];
        }
        reverseRun(nxt, back, half);  // restore: nxt[pre] still points at the old start of the back half
        return res;
    }

    static boolean canFixWithOne(int[] nxt, char[] ch, int n, int head) {
        int t = firstMismatch(nxt, ch, head, n);  // viz: scan
        if (t == -1) return true;
        int nodeT = head;
        for (int step = 0; step < t; step++) nodeT = nxt[nodeT];
        int m = n - 2 * t - 1;  // the cards strictly between the two mismatched ones, plus one of them
        boolean okLeft = firstMismatch(nxt, ch, nxt[nodeT], m) == -1;  // viz: skip-left
        boolean okRight = firstMismatch(nxt, ch, nodeT, m) == -1;  // viz: skip-right
        return okLeft || okRight;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            char[] ch = (" " + in.next()).toCharArray();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            out.append(canFixWithOne(nxt, ch, n, head) ? "YES\n" : "NO\n");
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

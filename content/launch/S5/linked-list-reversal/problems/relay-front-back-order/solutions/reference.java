import java.io.*;
import java.util.*;

public class Main {
    // Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
    static int reverseChain(int[] nxt, int head) {
        int prev = 0, cur = head;
        while (cur != 0) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        return prev;
    }

    // nxt[i] is the runner after runner i (0 = none). Relinks the list into L1, Ln, L2, Ln-1, ...
    static void reorderLine(int[] nxt, int head) {
        // 1. Middle: slow stops on the last runner of the first half (the first half has ceil(n / 2) runners).
        int slow = head, fast = head;
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
        }
        int second = nxt[slow];
        nxt[slow] = 0;  // viz: cut
        // 2. Reverse the second half, so its first runner is the old last runner Ln.
        second = reverseChain(nxt, second);
        // 3. Weave: one runner from the first half, then one from the reversed second half.
        int first = head;
        while (second != 0) {
            int aNext = nxt[first];
            int bNext = nxt[second];
            nxt[first] = second;
            nxt[second] = aNext;  // viz: weave
            first = aNext;
            second = bNext;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            reorderLine(nxt, head);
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

import java.io.*;
import java.util.*;

public class Main {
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

    static void reorderLine(int[] nxt, int head) {
        if (nxt[head] == 0) return;
        // BUG: the "delete the middle" habit. slow stops ON the middle runner and the cut is made just
        // before it, so for odd n the first half is one runner SHORTER than the second half.
        int slow = head, fast = head, beforeSlow = 0;
        while (fast != 0 && nxt[fast] != 0) {
            beforeSlow = slow;
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
        }
        nxt[beforeSlow] = 0;
        int second = reverseChain(nxt, slow);
        int first = head;
        while (first != 0 && second != 0) {
            int aNext = nxt[first];
            int bNext = nxt[second];
            nxt[first] = second;
            nxt[second] = aNext;  // when the first half runs out, the rest of the second half is lost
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

import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the guard after guard i on the roster (0 = none); guards are 1..n.
    // Moves the last guard to the top k times, in O(n) for any k, and returns the new first guard.
    static int rotateRight(int[] nxt, int head, long k) {
        // Step 1: walk to the last guard and count the guards.
        long n = 1;
        int tail = head;
        while (nxt[tail] != 0) {
            tail = nxt[tail];
            n++;  // viz: count
        }
        // Step 2: k full turns change nothing, so only k % n moves matter.
        long r = k % n;
        if (r == 0) return head;
        // Step 3: the new last guard is the (n - r)-th guard from the top.
        int newTail = head;
        for (long i = 0; i < n - r - 1; i++) {
            newTail = nxt[newTail];  // viz: find
        }
        int newHead = nxt[newTail];
        // Step 4: cut after newTail and hang the old top part after the old last guard.
        nxt[newTail] = 0;
        nxt[tail] = head;  // viz: cut
        return newHead;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            long k = in.nextLong();
            int[] badge = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) badge[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = rotateRight(nxt, head, k);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(badge[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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

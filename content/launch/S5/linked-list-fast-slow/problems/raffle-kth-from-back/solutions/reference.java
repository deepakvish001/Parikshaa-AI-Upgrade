import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the person behind person i (0 = none); people are 1..n.
    // Returns the k-th person from the back, or 0 if the line has fewer than k people.
    static int kthFromEnd(int[] nxt, int head, int k) {
        int lead = head;
        // Open a gap of k: move lead k people back. If lead runs out first, the line is too short.
        for (int i = 0; i < k; i++) {
            if (lead == 0) return 0;  // viz: short
            lead = nxt[lead];  // viz: gap
        }
        // Move both at the same speed; the gap of k never changes.
        int trail = head;
        while (lead != 0) {
            trail = nxt[trail];
            lead = nxt[lead];  // viz: walk
        }
        // lead is one step past the last person, so trail is k people from the back.
        return trail;  // viz: found
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), k = in.nextInt();
            int[] val = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int who = kthFromEnd(nxt, head, k);
            if (who != 0) out.append(val[who]);
            else out.append("none");
            out.append('\n');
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

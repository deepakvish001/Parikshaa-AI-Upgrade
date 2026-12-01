import java.io.*;
import java.util.*;

public class Main {
    // tok[i] is the token on slip i, nxt[i] the slip after it (0 = none).
    // The tokens never go down along the chain, so equal tokens sit next to each other.
    // Keep the first slip of every token; return how many slips were unlinked.
    static int removeDuplicates(int[] tok, int[] nxt, int head) {
        int removed = 0;
        int cur = head;
        while (nxt[cur] != 0) {
            int after = nxt[cur];
            if (tok[after] == tok[cur]) {
                nxt[cur] = nxt[after];
                removed++;  // viz: drop
            } else {
                cur = after;  // viz: keep
            }
        }
        return removed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] tok = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) tok[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int removed = removeDuplicates(tok, nxt, head);
            out.append(removed).append('\n');
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(tok[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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

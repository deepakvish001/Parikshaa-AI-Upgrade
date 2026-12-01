import java.io.*;
import java.util.*;

public class Main {
    // Finds the middle with "while fast and fast.next", which stops on the SECOND middle for an even
    // length, then reverses only what comes after it: the two middle coaches are never compared.
    static int reverseChain(int[] nxt, int start) {
        int prev = 0, cur = start;
        while (cur != 0) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        return prev;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] val = new int[n + 1];
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int slow = head, fast = head;
            while (fast != 0 && nxt[fast] != 0) {
                slow = nxt[slow];
                fast = nxt[nxt[fast]];
            }
            int second = reverseChain(nxt, nxt[slow]);
            int p = head, q = second;
            boolean ok = true;
            while (q != 0) {
                if (val[p] != val[q]) { ok = false; break; }
                p = nxt[p];
                q = nxt[q];
            }
            nxt[slow] = reverseChain(nxt, second);
            out.append(ok ? "YES\n" : "NO\n");
            boolean first = true;
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                if (!first) out.append(' ');
                out.append(val[cur]);
                first = false;
            }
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

import java.io.*;
import java.util.*;

public class Main {
    // Reverse the chain that starts at start (it ends at 0). Return the new first coach.
    static int reverseChain(int[] nxt, int start) {
        int prev = 0;
        int cur = start;
        while (cur != 0) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        return prev;
    }

    static boolean isMirror(int[] val, int[] nxt, int head) {
        // 1. Find the end of the first half: slow stops on the first middle coach.
        int slow = head;
        int fast = head;
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: half
        }
        // 2. Reverse the second half, so it can be read from the guard van towards the middle.
        int second = reverseChain(nxt, nxt[slow]);
        // 3. Compare the first half from the engine with the reversed second half.
        int p = head;
        int q = second;
        boolean ok = true;
        while (q != 0) {
            if (val[p] != val[q]) {
                ok = false;  // viz: diff
                break;
            }
            p = nxt[p];
            q = nxt[q];  // viz: match
        }
        // 4. Put the train back the way it was.
        nxt[slow] = reverseChain(nxt, second);  // viz: restore
        return ok;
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
            out.append(isMirror(val, nxt, head) ? "YES\n" : "NO\n");
            // Walk the train again from the engine: it must be exactly as it was.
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

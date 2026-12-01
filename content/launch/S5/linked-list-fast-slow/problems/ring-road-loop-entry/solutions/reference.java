import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the stop after stop i; 0 means the route ends at the depot.
    static int loopEntry(int[] nxt, int s) {
        int slow = s;
        int fast = s;
        // Phase 1: slow moves 1 stop, fast moves 2 stops, until they meet or fast falls off the end.
        while (true) {
            if (nxt[fast] == 0 || nxt[nxt[fast]] == 0) {
                return -1;  // viz: none
            }
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: move
            if (slow == fast) {
                break;  // viz: meet
            }
        }
        // Phase 2: slow goes back to the start; both move 1 stop. They meet at the loop entry.
        slow = s;
        while (slow != fast) {
            slow = nxt[slow]; fast = nxt[fast];  // viz: walk
        }
        return slow;  // viz: entry
    }

    // Walk round the loop once: the stop whose arrow points back to entry closes the ring.
    static int loopCloser(int[] nxt, int entry) {
        int cur = entry;
        while (nxt[cur] != entry) cur = nxt[cur];
        return cur;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), s = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int entry = loopEntry(nxt, s);
            if (entry == -1) out.append("-1\n");
            else out.append(entry).append(' ').append(loopCloser(nxt, entry)).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the bulb after bulb i (0 = none). Groups of k from the front: group 1 is flipped, group 2 kept,
    // group 3 flipped, and so on. A short last group follows the same turn. Slot 0 is the dummy before bulb 1.
    static int flipAlternate(int[] nxt, int head, int k) {
        nxt[0] = head;
        int groupPrev = 0;  // the last bulb before the current group
        boolean flip = true;
        while (nxt[groupPrev] != 0) {
            if (flip) {
                int first = nxt[groupPrev];  // the group's old first bulb, its last after the flip
                int prev = 0, cur = first, count = 0;
                while (cur != 0 && count < k) {  // a short group is flipped too
                    int after = nxt[cur];
                    nxt[cur] = prev;
                    prev = cur;
                    cur = after;
                    count++;
                }
                nxt[groupPrev] = prev;  // the part before leads into the flipped group
                nxt[first] = cur;
                groupPrev = first;
            } else {
                int count = 0;
                // BUG: stops one bulb early (count < k - 1), so the last bulb of every kept group is
                // treated as the first bulb of the next flipped group.
                while (nxt[groupPrev] != 0 && count < k - 1) {
                    groupPrev = nxt[groupPrev];
                    count++;
                }
            }
            flip = !flip;
        }
        return nxt[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = flipAlternate(nxt, head, k);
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

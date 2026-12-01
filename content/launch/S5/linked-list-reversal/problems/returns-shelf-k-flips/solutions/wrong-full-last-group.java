import java.io.*;
import java.util.*;

public class Main {
    static int reverseInGroups(int[] nxt, int head, int k) {
        nxt[0] = head;
        int groupPrev = 0;
        while (true) {
            int probe = nxt[groupPrev];
            int count = 0;
            while (probe != 0 && count < k) {
                probe = nxt[probe];
                count++;
            }
            // BUG: "if the walk reached the end, the group is not full". A full last group of exactly
            // k books also ends at 0, so it is wrongly left as it is.
            if (probe == 0) break;
            int first = nxt[groupPrev];
            int prev = probe;
            int cur = first;
            for (int step = 0; step < k; step++) {
                int after = nxt[cur];
                nxt[cur] = prev;
                prev = cur;
                cur = after;
            }
            nxt[groupPrev] = prev;
            groupPrev = first;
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
            head = reverseInGroups(nxt, head, k);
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

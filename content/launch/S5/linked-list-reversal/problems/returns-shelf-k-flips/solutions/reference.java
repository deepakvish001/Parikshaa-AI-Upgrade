import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the book after book i (0 = none). Slot 0 is never a book, so it is the dummy:
    // nxt[0] holds the first book, and the dummy is the "last book" before the first group.
    static int reverseInGroups(int[] nxt, int head, int k) {
        nxt[0] = head;
        int groupPrev = 0;
        while (true) {
            // Are there k books after groupPrev? Walk at most k steps to find out.
            int probe = nxt[groupPrev];
            int count = 0;
            while (probe != 0 && count < k) {
                probe = nxt[probe];
                count++;
            }
            if (count < k) break;  // fewer than k left: this last group stays as it is
            int first = nxt[groupPrev];  // the old first of the group; it will be the group's last
            int prev = probe;  // start prev at the book after the group, so the group's last points there
            int cur = first;
            for (int step = 0; step < k; step++) {
                int after = nxt[cur];  // save the rest before this arrow is turned around
                nxt[cur] = prev;  // viz: turn
                prev = cur;
                cur = after;
            }
            nxt[groupPrev] = prev;  // viz: join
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

import java.io.*;
import java.util.*;

public class Main {
    static int turnGroups(int[] nxt, int n, int head) {
        int dummy = n + 1;
        nxt[dummy] = head;
        int before = dummy;  // the cadet just before the current group
        int size = 1;
        while (nxt[before] != 0) {
            int cnt = 0;
            int p = nxt[before];
            while (p != 0 && cnt < size) {  // count the group, at most size cadets
                cnt++;
                p = nxt[p];
            }
            if (cnt < size && cnt % 2 == 1) {
                break;
            }
            int first = nxt[before];
            int prev = 0;
            int cur = first;
            for (int step = 0; step < cnt; step++) {
                int after = nxt[cur];
                nxt[cur] = prev;
                prev = cur;
                cur = after;
            }
            nxt[before] = prev;
            nxt[first] = cur;
            before = prev;  // BUG: prev is the NEW first cadet of the group, not its last one, so the
            // next group is stitched in after the wrong cadet and cadets of this group are skipped
            size++;
        }
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = turnGroups(nxt, n, head);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
            }
        }
        System.out.print(out);
    }
}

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

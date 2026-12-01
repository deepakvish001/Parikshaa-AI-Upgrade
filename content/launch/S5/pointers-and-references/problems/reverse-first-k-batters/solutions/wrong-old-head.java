import java.io.*;
import java.util.*;

public class Main {
    static int reverseFirstK(int[] nxt, int head, int k) {
        int prev = 0, cur = head;
        for (int step = 0; step < k; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[head] = cur;
        return head;  // BUG: returns the old first batter, who is now k-th, instead of prev
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = reverseFirstK(nxt, head, k);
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

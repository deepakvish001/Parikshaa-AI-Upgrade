import java.io.*;
import java.util.*;

public class Main {
    static int reverseBetween(int[] nxt, int n, int head, int l, int r) {
        int dummy = n + 1;
        nxt[dummy] = head;
        int before = dummy;
        for (int step = 0; step < l - 1; step++) before = nxt[before];
        int first = nxt[before];
        int prev = 0, cur = first;
        for (int step = 0; step < r - l + 1; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[before] = prev;
        // BUG: the second stitch nxt[first] = cur is missing. first (now the end of the stretch)
        // keeps the 0 it got in the first round, so everyone after position r is cut off.
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), l = in.nextInt(), r = in.nextInt();
            int[] v = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) v[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = reverseBetween(nxt, n, head, l, r);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(v[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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

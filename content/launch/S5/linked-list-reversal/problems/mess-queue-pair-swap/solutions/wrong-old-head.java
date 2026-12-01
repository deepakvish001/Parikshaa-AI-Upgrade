import java.io.*;
import java.util.*;

public class Main {
    static int swapPairs(int[] nxt, int n, int head) {
        int dummy = n + 1;
        nxt[dummy] = head;
        int tail = dummy;
        while (nxt[tail] != 0 && nxt[nxt[tail]] != 0) {
            int a = nxt[tail];
            int b = nxt[a];
            int after = nxt[b];
            nxt[tail] = b;
            nxt[b] = a;
            nxt[a] = after;
            tail = a;
        }
        return head;  // BUG: the old first student is now second; the new first is nxt[dummy]
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] v = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) v[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = swapPairs(nxt, n, head);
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

import java.io.*;
import java.util.*;

public class Main {
    static int mergeRoutes(int[] tm, int[] nxt, int a, int b) {
        int dummy = nxt.length - 1;
        int tail = dummy;
        while (a != 0 && b != 0) {
            if (a <= b) {  // BUG: compares the packet numbers (who the node is), not the times (its value)
                nxt[tail] = a;
                tail = a;
                a = nxt[a];
            } else {
                nxt[tail] = b;
                tail = b;
                b = nxt[b];
            }
        }
        nxt[tail] = a != 0 ? a : b;
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[] tm = new int[n + 2], nxt = new int[n + 2];
        for (int i = 1; i <= n; i++) tm[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int head = mergeRoutes(tm, nxt, a, b);
        StringBuilder out = new StringBuilder();
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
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

import java.io.*;
import java.util.*;

public class Main {
    // When a coach comes back it fixes nxt[a] = x but forgets prv[b] = x, so the coach behind
    // the returned coach still thinks a is in front of it.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] prv = new int[n + 2], nxt = new int[n + 2], pit = new int[q + 1];
        int top = 0;
        for (int i = 0; i <= n + 1; i++) {
            prv[i] = i - 1;
            nxt[i] = i + 1;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String c = in.next();
            if (c.equals("D")) {
                int x = in.nextInt();
                nxt[prv[x]] = nxt[x];
                prv[nxt[x]] = prv[x];
                pit[top++] = x;
            } else if (c.equals("R")) {
                if (top == 0) continue;
                int x = pit[--top];
                nxt[prv[x]] = x;
            } else {
                int x = in.nextInt();
                int b = nxt[x] == n + 1 ? 0 : nxt[x];
                out.append(prv[x]).append(' ').append(b).append('\n');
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

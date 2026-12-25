import java.io.*;
import java.util.*;

public class Main {
    static int n, edges;
    static int[] troop, head, size, nxt, prv;

    static void move(int x, int t) {
        int old = troop[x], left = (x + n - 1) % n, right = (x + 1) % n;
        if (n > 1) edges -= (troop[left] != old ? 1 : 0) + (troop[right] != old ? 1 : 0);
        if (prv[x] >= 0) nxt[prv[x]] = nxt[x];
        else head[old] = nxt[x];
        if (nxt[x] >= 0) prv[nxt[x]] = prv[x];
        size[old]--;
        troop[x] = t;
        prv[x] = -1;
        nxt[x] = head[t];
        if (head[t] >= 0) prv[head[t]] = x;
        head[t] = x;
        size[t]++;
        if (n > 1) edges += (troop[left] != t ? 1 : 0) + (troop[right] != t ? 1 : 0);
    }
    // ev[i] is {kind, a, b}. Return the answer after each event.
    static int[] countStretches(int count, int[][] ev) {
        n = count;
        int ids = n + ev.length;
        troop = new int[n];
        head = new int[ids];
        size = new int[ids];
        nxt = new int[n];
        prv = new int[n];
        Arrays.fill(head, -1);
        for (int i = 0; i < n; i++) {
            troop[i] = head[i] = i;
            size[i] = 1;
            nxt[i] = prv[i] = -1;
        }
        edges = n > 1 ? n : 0;
        int fresh = n;
        int[] out = new int[ev.length];
        for (int i = 0; i < ev.length; i++) {
            int x = troop[ev[i][1] - 1];
            if (ev[i][0] == 1) {
                int y = troop[ev[i][2] - 1];
                if (x != y) {
                    if (size[x] < size[y]) {
                        int s = x;
                        x = y;
                        y = s;
                    }
                    while (head[y] >= 0) move(head[y], x);
                }
            } else if (size[x] > 1) {
                move(ev[i][1] - 1, fresh++);
            }
            out[i] = Math.max(1, edges);  // viz: event
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt(), q = in.nextInt();
        int[][] ev = new int[q][3];
        for (int i = 0; i < q; i++) {
            ev[i][0] = in.nextInt();
            ev[i][1] = in.nextInt();
            if (ev[i][0] == 1) ev[i][2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : countStretches(count, ev)) sb.append(v).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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

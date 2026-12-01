import java.io.*;
import java.util.*;

public class Main {
    // Announcement i happens at t[i] = g[0] + ... + g[i]. For each i, the loudest j <= i with
    // t[i] - t[j] <= w. Deque of indices whose loudness falls from front to back.
    static int[] loudestRecent(int[] g, int[] v, long w) {
        int n = v.length;
        long[] t = new long[n];
        long now = 0;
        for (int i = 0; i < n; i++) {
            now += g[i];
            t[i] = now;
        }
        int[] dq = new int[n];  // int[] deque: dq[head .. tail - 1]
        int head = 0, tail = 0;
        int[] res = new int[n];
        for (int i = 0; i < n; i++) {
            while (tail > head && v[dq[tail - 1]] <= v[i]) tail--;  // older and not louder: useless
            dq[tail++] = i;
            while (t[i] - t[dq[head]] > w) head++;  // more than w seconds ago; may remove many at once
            int top = v[dq[head]];  // viz: answer
            res[i] = top;
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long w = in.nextLong();
        int[] g = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[] res = loudestRecent(g, v, w);
        StringBuilder out = new StringBuilder();
        for (int x : res) out.append(x).append('\n');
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

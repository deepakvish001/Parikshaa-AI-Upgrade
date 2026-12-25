import java.io.*;
import java.util.*;

public class Main {
    // times[i - 1] is for item i. needs[i] = {a, b}. Return {one cook, enough cooks}.
    static long[] cookTime(int[] times, int[][] needs, int[] ready, int s) {
        int n = times.length, m = needs.length;
        int[] head = new int[n + 1], to = new int[m], nxt = new int[m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[i] = needs[i][1];
            nxt[i] = head[needs[i][0]];
            head[needs[i][0]] = i;
        }
        long[] finish = new long[n + 1];
        Arrays.fill(finish, -1);
        for (int v : ready) finish[v] = 0;
        long total = 0;
        int[] todo = new int[2 * (m + n) + 2];
        int top = 0;
        todo[top++] = s;
        while (top > 0) {
            int code = todo[--top];
            int v = Math.abs(code);
            if (finish[v] >= 0) continue;
            if (code < 0) {
                long latest = 0;
                for (int e = head[v]; e >= 0; e = nxt[e]) latest = Math.max(latest, finish[to[e]]);
                total += times[v - 1];
                finish[v] = latest + times[v - 1];  // viz: make
            } else {
                todo[top++] = -v;
                for (int e = head[v]; e >= 0; e = nxt[e])
                    if (finish[to[e]] < 0) todo[top++] = to[e];
            }
        }
        return new long[] {total, finish[s]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), s = in.nextInt();
        int[] times = new int[n];
        for (int i = 0; i < n; i++) times[i] = in.nextInt();
        int[][] needs = new int[m][];
        for (int i = 0; i < m; i++) needs[i] = new int[] {in.nextInt(), in.nextInt()};
        int[] ready = new int[k];
        for (int i = 0; i < k; i++) ready[i] = in.nextInt();
        long[] answer = cookTime(times, needs, ready, s);
        System.out.println(answer[0] + " " + answer[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    // to[1..n] is the next server, to[0] is unused. Return {t, busy}.
    static int[] steadyMoment(int n, int[] to) {
        int[] pointed = new int[n + 1], queue = new int[n];
        for (int v = 1; v <= n; v++) pointed[to[v]]++;
        int tail = 0, head = 0, t = 0;
        for (int v = 1; v <= n; v++)
            if (pointed[v] == 0) queue[tail++] = v;
        while (head < tail) {
            t++;
            int end = tail;
            while (head < end) {
                int u = to[queue[head++]];
                pointed[u]--;  // viz: drop
                if (pointed[u] == 0) queue[tail++] = u;
            }
        }
        return new int[] {t, n - tail};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        int[] answer = steadyMoment(n, to);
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

import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    // to[i] and the students are numbered from 1; to[0] is unused.
    static long freeCircles(int[] to, String s) {
        int n = to.length - 1;
        boolean[] taken = new boolean[n + 1], done = new boolean[n + 1];
        for (int i = 1; i <= n; i++) taken[to[i]] = true;
        int chains = 0, clean = 0, closed = 0;
        for (int start = 1; start <= n; start++) {
            if (taken[start]) continue;
            boolean mark = false;
            for (int at = start; at != 0; at = to[at]) {
                done[at] = true;  // viz: walk
                mark = mark || s.charAt(at - 1) == '1';
            }
            chains++;
            if (!mark) clean++;
        }
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            boolean mark = false;
            for (int at = start; !done[at]; at = to[at]) {
                done[at] = true;  // viz: ring
                mark = mark || s.charAt(at - 1) == '1';
            }
            if (!mark) closed++;
        }
        long[] inv = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (M - M / i) * inv[(int) (M % i)] % M;
        long answer = closed;
        for (int i = chains - clean + 1; i <= chains; i++) answer = (answer + inv[i]) % M;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        System.out.println(freeCircles(to, in.next()));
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

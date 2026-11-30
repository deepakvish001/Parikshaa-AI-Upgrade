import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        // pre[i] = money from stalls 1..i; pre[0] = 0 so that pre[e] - pre[s - 1] works for s = 1 too.
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            pre[i] = pre[i - 1] + in.nextLong();   // viz: pre
        }
        long total = pre[n];
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int s = in.nextInt();
            long k = in.nextLong();
            long laps = k / n, rem = k % n;   // viz: split
            // The partial lap is the stalls s, s + 1, ..., e (rem stalls). Past n it wraps to stall 1.
            int e = (int) (s + rem - 1);
            long part;
            if (e <= n) part = pre[e] - pre[s - 1];
            else part = pre[n] - pre[s - 1] + pre[e - n];
            long answer = laps * total + part;   // viz: answer
            out.append(answer).append('\n');
        }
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

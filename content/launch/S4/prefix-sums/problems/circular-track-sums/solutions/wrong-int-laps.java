import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + in.nextLong();
        int total = (int) pre[n];
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int s = in.nextInt(), k = in.nextInt();
            int laps = k / n, rem = k % n;
            int e = s + rem - 1;
            long part = e <= n ? pre[e] - pre[s - 1] : pre[n] - pre[s - 1] + pre[e - n];
            // Mistake: laps * total is int * int, so it wraps before it is stored in the long.
            long answer = laps * total + part;
            out.append(answer).append('\n');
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

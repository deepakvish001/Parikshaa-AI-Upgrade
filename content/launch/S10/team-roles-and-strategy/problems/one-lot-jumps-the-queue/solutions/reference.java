import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i]: scale minutes and cut-off of lot i+1. Return {on-time count, moved lot or 0}.
    static int[] jumpQueue(int[] d, int[] c) {
        int n = d.length;
        int top = 10001;
        int[] tree = new int[top + 1];
        long[] spare = new long[n];
        long clock = 0;
        int later = 0;
        for (int i = 0; i < n; i++) {
            clock += d[i];
            spare[i] = c[i] - clock;
            if (spare[i] >= 0) later++;
        }
        int best = later, lot = 0, earlier = 0;
        for (int j = 0; j < n; j++) {
            if (spare[j] >= 0) later--;
            int below = 0;
            for (int at = d[j]; at > 0; at &= at - 1) below += tree[at];
            int fits = earlier - below;  // viz: ahead
            int got = later + fits + (d[j] <= c[j] ? 1 : 0);  // viz: total
            if (got > best) { best = got; lot = j + 1; }
            if (spare[j] >= 0) {
                earlier++;
                for (int at = (int) Math.min(spare[j], top - 1) + 1; at <= top; at += at & -at) tree[at]++;
            }
        }
        return new int[] {best, lot};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[] r = jumpQueue(d, c);
        System.out.println(r[0] + " " + r[1]);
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

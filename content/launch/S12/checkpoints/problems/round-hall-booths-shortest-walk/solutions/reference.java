import java.io.*;
import java.util.*;

public class Main {
    static long[][] t;

    static void leaf(int i, long v) {
        long hi = Math.max(v, 0), lo = Math.min(v, 0);
        t[i] = new long[] {v, hi, hi, hi, lo, lo, lo};
    }

    static void pull(int i) {
        long[] l = t[2 * i], r = t[2 * i + 1];
        t[i] = new long[] {l[0] + r[0], Math.max(l[1], l[0] + r[1]), Math.max(r[2], r[0] + l[2]),
            Math.max(Math.max(l[3], r[3]), l[2] + r[1]), Math.min(l[4], l[0] + r[4]), Math.min(r[5], r[0] + l[5]),
            Math.min(Math.min(l[6], r[6]), l[5] + r[4])};
    }

    // a is the list of queues (index 0 is booth 1), changes holds pairs {j, x}. Return the q answers.
    static long[] shortestWalks(int n, long c, long[] a, long[][] changes) {
        int size = 1;
        while (size < n) size *= 2;
        t = new long[2 * size][7];
        for (int i = 0; i < n; i++) leaf(size + i, a[i] - c);
        for (int i = size - 1; i > 0; i--) pull(i);
        long[] answers = new long[changes.length];
        for (int k = 0; k < changes.length; k++) {
            int i = size + (int) changes[k][0] - 1;
            leaf(i, changes[k][1] - c);  // viz: set
            for (i /= 2; i > 0; i /= 2) pull(i);
            if (t[1][0] > 0) {
                answers[k] = -1;  // viz: full
            } else {
                long block = Math.max(t[1][3], t[1][0] - t[1][6]);
                answers[k] = (block + c - 1) / c;  // viz: answer
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long c = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[][] changes = new long[q][2];
        for (int i = 0; i < q; i++) {
            changes[i][0] = in.nextLong();
            changes[i][1] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long v : shortestWalks(n, c, a, changes)) out.append(v).append('\n');
        System.out.print(out);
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

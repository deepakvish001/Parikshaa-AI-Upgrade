import java.io.*;
import java.util.*;

public class Main {
    // a < b. A queue hands out the numbers in increasing order: shorter numbers first,
    // and among numbers of one length, the one with the smaller start first.
    // The 100000-th number has 16 digits, so long is needed.
    static long[] buildTokens(int a, int b, int m) {
        // Mistake: the numbers are kept in int, so once x * 10 + a passes 2147483647 it wraps round.
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.addLast(a);
        q.addLast(b);
        long[] tokens = new long[m];
        int got = 0;
        while (got < m) {
            int x = q.pollFirst();
            tokens[got++] = x;
            q.addLast(x * 10 + a);
            q.addLast(x * 10 + b);
        }
        return tokens;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d1 = in.nextInt(), d2 = in.nextInt(), t = in.nextInt();
        int a = Math.min(d1, d2), b = Math.max(d1, d2);
        int[] ks = new int[t];
        int m = 0;
        for (int i = 0; i < t; i++) {
            ks[i] = in.nextInt();
            m = Math.max(m, ks[i]);
        }
        long[] tokens = buildTokens(a, b, m);
        StringBuilder out = new StringBuilder();
        for (int k : ks) out.append(tokens[k - 1]).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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

import java.io.*;
import java.util.*;

public class Main {
    static long[] walkSteps(long w, long[][] queries) {
        long[] answers = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long x = queries[i][0], y = queries[i][1];
            long r1 = (x - 1) / w, c1 = (x - 1) % w;
            long r2 = (y - 1) / w, c2 = (y - 1) % w;
            c1 = r1 % 2 == 1 ? w - c1 : c1 + 1;  // viz: first
            c2 = r2 % 2 == 1 ? w - c2 : c2 + 1;  // viz: second
            long steps = r1 == r2 ? Math.abs(c1 - c2) : Math.abs(r1 - r2) + Math.min(c1 + c2, 2 * (w + 1) - c1 - c2);
            answers[i] = steps;  // viz: add
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long w = in.nextLong();
        int q = in.nextInt();
        long[][] queries = new long[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextLong();
            queries[i][1] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long v : walkSteps(w, queries)) out.append(v).append('\n');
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

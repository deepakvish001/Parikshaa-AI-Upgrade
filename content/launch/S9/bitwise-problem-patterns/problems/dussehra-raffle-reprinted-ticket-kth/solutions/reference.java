import java.io.*;
import java.util.*;

public class Main {
    // each query is {low, high, c, k}. Return one answer per query.
    static long[] kthTickets(long[][] queries) {
        long[] answers = new long[queries.length];
        long[][] blocks = new long[130][2];
        for (int i = 0; i < queries.length; i++) {
            long low = queries[i][0], high = queries[i][1], c = queries[i][2], k = queries[i][3];
            int count = 0;
            for (long at = low; at <= high;) {
                long size = at != 0 ? (at & -at) : (1L << 60);
                while (at + size - 1 > high) size /= 2;
                long start = (at ^ c) & ~(size - 1);
                blocks[count][0] = start;  // viz: block
                blocks[count++][1] = size;
                at += size;
            }
            java.util.Arrays.sort(blocks, 0, count, (x, y) -> Long.compare(x[0], y[0]));
            for (int j = 0; j < count; j++) {
                if (k <= blocks[j][1]) {
                    answers[i] = blocks[j][0] + k - 1;  // viz: found
                    break;
                }
                k -= blocks[j][1];  // viz: skip
            }
            blocks = new long[130][2];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[][] queries = new long[q][4];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 4; j++) queries[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long answer : kthTickets(queries)) out.append(answer).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    // Each query is {n, s, p, k}. Return the second of the k-th sniff for each.
    static long[] sniffTimes(long[][] queries) {
        long[] answers = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long n = queries[i][0], s = queries[i][1], p = queries[i][2], k = queries[i][3];
            if (n == 1) {
                answers[i] = k - 1;
                continue;
            }
            long period = 2 * (n - 1);
            long a = (p - 1 - (s - 1) + period) % period;
            long b = (period - (p - 1) - (s - 1) + period) % period;  // viz: offsets
            long first = Math.min(a, b), second = Math.max(a, b);
            long size = a == b ? 1 : 2;
            long offset = (k - 1) % size == 0 ? first : second;
            answers[i] = (k - 1) / size * period + offset;  // viz: jump
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[][] queries = new long[q][4];
        for (long[] query : queries)
            for (int i = 0; i < 4; i++) query[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long answer : sniffTimes(queries)) out.append(answer).append('\n');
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

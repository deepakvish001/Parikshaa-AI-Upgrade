import java.io.*;
import java.util.*;

public class Main {
    static long[] mixCounts(int[][] events) {
        final int TOP = 100001;
        int[] mu = new int[TOP], count = new int[TOP], size = new int[TOP];
        for (int d = 1; d < TOP; d++)
            for (int x = d; x < TOP; x += d) size[x]++;
        int[][] divisors = new int[TOP][], prefix = new int[TOP][];
        int[] fill = new int[TOP];
        for (int x = 1; x < TOP; x++) divisors[x] = new int[size[x]];
        mu[1] = 1;
        for (int d = 1; d < TOP; d++) {
            for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
            for (int x = d; x < TOP; x += d) divisors[x][fill[x]++] = d;
        }
        for (int d = 1; d < TOP; d++) {
            prefix[d] = new int[size[d] + 1];
            for (int i = 0; i < size[d]; i++) prefix[d][i + 1] = prefix[d][i] + mu[d / divisors[d][i]];
        }
        int m = 0;
        for (int[] e : events)
            if (e[0] == 3) m++;
        long[] answers = new long[m];
        int at = 0;
        for (int[] e : events) {
            int x = e[1];
            if (e[0] != 3) {
                for (int d : divisors[x]) count[d] += e[0] == 1 ? 1 : -1;
                continue;
            }
            long total = 0;
            for (int d : divisors[x]) {
                int pos = Arrays.binarySearch(divisors[d], e[2]);
                pos = pos >= 0 ? pos + 1 : -pos - 1;
                total += (long) count[d] * prefix[d][pos];  // viz: weigh
            }
            answers[at++] = total;  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 3) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : mixCounts(events)) out.append(v).append('\n');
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

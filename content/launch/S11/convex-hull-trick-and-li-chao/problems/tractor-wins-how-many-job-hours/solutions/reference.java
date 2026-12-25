import java.io.*;
import java.util.*;

public class Main {
    // fee and rate are for tractors 0..n-1. Return the counts.
    static long[] hoursWon(int n, long hours, long[] fee, long[] rate) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> {
            if (rate[a] != rate[b]) return Long.compare(rate[b], rate[a]);
            if (fee[a] != fee[b]) return Long.compare(fee[a], fee[b]);
            return Integer.compare(a, b);
        });
        int[] st = new int[n];
        long[] start = new long[n];
        int top = 0;
        for (int i : order) {
            if (top > 0 && rate[st[top - 1]] == rate[i]) continue;
            long first = 1;
            while (top > 0) {
                int j = st[top - 1];
                long up = fee[i] - fee[j], run = rate[j] - rate[i];
                first = up / run + (up % run > 0 ? 1 : 0);  // viz: meet
                if (first > start[top - 1]) break;
                top--;
            }
            if (top == 0) first = 1;
            if (first <= hours) {
                st[top] = i;
                start[top++] = first;  // viz: keep
            }
        }
        long[] won = new long[n];
        for (int k = 0; k < top; k++) {
            long end = k + 1 < top ? start[k + 1] : hours + 1;
            won[st[k]] = end - start[k];
        }
        return won;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long hours = in.nextLong();
        long[] fee = new long[n], rate = new long[n];
        for (int i = 0; i < n; i++) {
            fee[i] = in.nextLong();
            rate[i] = in.nextLong();
        }
        long[] won = hoursWon(n, hours, fee, rate);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(won[i]).append(i + 1 < n ? " " : "\n");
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

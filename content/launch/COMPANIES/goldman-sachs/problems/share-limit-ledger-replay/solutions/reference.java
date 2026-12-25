import java.io.*;
import java.util.*;

public class Main {
    static long[] add, low, high;

    static long run(int node, long h) {
        return Math.min(high[node], Math.max(low[node], h + add[node]));
    }

    static void join(int node) {
        int a = 2 * node, b = 2 * node + 1;
        add[node] = add[a] + add[b];
        low[node] = run(b, low[a]);
        high[node] = run(b, high[a]);
    }
    static long[] replayLedger(long limit, long[] orders, long[][] requests) {
        int size = 1;
        while (size < orders.length) size *= 2;
        add = new long[2 * size];
        low = new long[2 * size];
        high = new long[2 * size];
        for (int i = 0; i < 2 * size; i++) high[i] = limit;
        for (int i = 0; i < orders.length; i++) add[size + i] = orders[i];
        for (int node = size - 1; node > 0; node--) join(node);  // viz: join
        long[] answers = new long[requests.length];
        int count = 0;
        int[] later = new int[64];
        for (long[] request : requests) {
            if (request[0] == 1) {
                int node = size + (int) request[1] - 1;
                add[node] = request[2];
                for (node /= 2; node > 0; node /= 2) join(node);
                continue;
            }
            long holding = request[3];
            int top = 0;
            for (int left = (int) request[1] - 1 + size, right = (int) request[2] + size; left < right; left /= 2, right /= 2) {
                if ((left & 1) == 1) holding = run(left++, holding);
                if ((right & 1) == 1) later[top++] = --right;
            }
            while (top > 0) holding = run(later[--top], holding);
            answers[count++] = holding;
        }
        return java.util.Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long limit = in.nextLong();
        long[] orders = new long[n];
        for (int i = 0; i < n; i++) orders[i] = in.nextLong();
        long[][] requests = new long[q][4];
        for (long[] r : requests) {
            r[0] = in.nextLong();
            r[1] = in.nextLong();
            r[2] = in.nextLong();
            if (r[0] == 2) r[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : replayLedger(limit, orders, requests)) out.append(answer).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {

    // Each event is {1, l, r, v}, {2, l, r} or {3, l, r}. Return the answers in order.
    static List<Long> jamRecords(int n, long[] score, int[][] events) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        long[] score = new long[n];
        for (int i = 0; i < n; i++) score[i] = i < k ? in.nextLong() : score[i - k];
        int[][] events = new int[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            events[i] = new int[kind == 1 ? 4 : 3];
            events[i][0] = kind;
            for (int j = 1; j < events[i].length; j++) events[i][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long a : jamRecords(n, score, events)) sb.append(a).append('\n');
        System.out.print(sb);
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

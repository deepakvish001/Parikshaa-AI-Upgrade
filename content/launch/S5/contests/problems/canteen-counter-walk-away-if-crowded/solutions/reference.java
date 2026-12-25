import java.io.*;
import java.util.*;

public class Main {
    // Return the ready minute of every student, or -1 for one who walks away.
    static long[] foodMinutes(int[] t, int[] d, int[] p) {
        ArrayDeque<Long> line = new ArrayDeque<>();
        long[] ready = new long[t.length];
        for (int i = 0; i < t.length; i++) {
            while (!line.isEmpty() && line.peekFirst() <= t[i]) {
                line.pollFirst();  // viz: leave
            }
            if (line.size() > p[i]) {
                ready[i] = -1;  // viz: skip
            } else {
                long start = line.isEmpty() ? t[i] : line.peekLast();
                line.addLast(start + d[i]);  // viz: join
                ready[i] = start + d[i];
            }
        }
        return ready;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        int[] d = new int[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : foodMinutes(t, d, p)) out.append(v).append('\n');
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

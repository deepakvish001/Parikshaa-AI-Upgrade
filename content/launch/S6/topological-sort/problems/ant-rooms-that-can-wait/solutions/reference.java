import java.io.*;
import java.util.*;

public class Main {
    // t[i] is the time of room i + 1; rule i is u[i] before v[i]. Return n numbers.
    static long[] spareHours(long[] t, int[] u, int[] v) {
        int n = t.length;
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i < n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n], order = new int[n];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i] - 1).add(v[i] - 1);
            waiting[v[i] - 1]++;
        }
        int count = 0;
        for (int i = 0; i < n; i++)
            if (waiting[i] == 0) order[count++] = i;
        long[] start = new long[n], end = new long[n], spare = new long[n];
        long total = 0;
        for (int i = 0; i < count; i++) {
            int room = order[i];
            long done = start[room] + t[room];
            total = Math.max(total, done);
            for (int w : after.get(room)) {
                start[w] = Math.max(start[w], done);
                if (--waiting[w] == 0) order[count++] = w;
            }
        }
        Arrays.fill(end, total);
        for (int i = n - 1; i >= 0; i--) {
            int room = order[i];
            for (int w : after.get(room)) end[room] = Math.min(end[room], end[w] - t[w]);
            spare[room] = end[room] - t[room] - start[room];  // viz: back
        }
        return spare;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : spareHours(t, u, v)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

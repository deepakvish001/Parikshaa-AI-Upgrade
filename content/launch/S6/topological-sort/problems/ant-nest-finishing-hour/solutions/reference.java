import java.io.*;
import java.util.*;

public class Main {
    // t[i] is the time of room i + 1; rule i is u[i] before v[i]. Return the hour or -1.
    static long nestReadyHour(long[] t, int[] u, int[] v) {
        int n = t.length;
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i < n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i] - 1).add(v[i] - 1);
            waiting[v[i] - 1]++;
        }
        int[] ready = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++)
            if (waiting[i] == 0) ready[top++] = i;
        long[] start = new long[n];
        int done = 0;
        long best = 0;
        while (top > 0) {
            int room = ready[--top];
            long end = start[room] + t[room];  // viz: dig
            done++;
            if (end > best) best = end;
            for (int w : after.get(room)) {
                if (end > start[w]) start[w] = end;
                if (--waiting[w] == 0) ready[top++] = w;
            }
        }
        return done == n ? best : -1;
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
        System.out.println(nestReadyHour(t, u, v));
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

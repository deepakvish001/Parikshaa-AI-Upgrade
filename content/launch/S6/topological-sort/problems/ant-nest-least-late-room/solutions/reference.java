import java.io.*;
import java.util.*;

public class Main {
    // t[i], d[i] belong to room i + 1; rule i is u[i] before v[i]. Return the value or -1.
    static long smallestLateness(long[] t, long[] d, int[] u, int[] v) {
        int n = t.length;
        List<List<Integer>> before = new ArrayList<>();
        for (int i = 0; i < n; i++) before.add(new ArrayList<>());
        int[] later = new int[n];
        for (int i = 0; i < u.length; i++) {
            before.get(v[i] - 1).add(u[i] - 1);
            later[u[i] - 1]++;
        }
        PriorityQueue<Integer> open = new PriorityQueue<>((a, b) -> Long.compare(d[b], d[a]));
        long hour = 0, worst = 0;
        for (int i = 0; i < n; i++) {
            hour += t[i];
            if (later[i] == 0) open.add(i);
        }
        int placed = 0;
        while (!open.isEmpty()) {
            int room = open.poll();
            worst = Math.max(worst, hour - d[room]);  // viz: last
            hour -= t[room];
            placed++;
            for (int w : before.get(room))
                if (--later[w] == 0) open.add(w);
        }
        return placed == n ? worst : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] t = new long[n], d = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(smallestLateness(t, d, u, v));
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

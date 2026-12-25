import java.io.*;
import java.util.*;

public class Main {
    // Return the court of each group (0 = goes home).
    static int[] assignCourts(int n, int k, long c, long[] a, long[] d, long[] p) {
        PriorityQueue<Integer> free = new PriorityQueue<>();
        PriorityQueue<long[]> busy = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        for (int j = 1; j <= k; j++) free.add(j);
        int[] result = new int[n];
        for (int i = 0; i < n; i++) {
            while (!busy.isEmpty() && busy.peek()[0] <= a[i]) free.add((int) busy.poll()[1]);
            int court = 0;
            long start = a[i];
            if (!free.isEmpty()) {
                court = free.poll();
            } else if (busy.peek()[0] - a[i] <= p[i]) {
                long[] top = busy.poll();
                start = top[0];
                court = (int) top[1];
            }
            if (court != 0) busy.add(new long[] {start + d[i] + c, court});
            result[i] = court;  // viz: serve
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long c = in.nextLong();
        long[] a = new long[n], d = new long[n], p = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            d[i] = in.nextLong();
            p[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int x : assignCourts(n, k, c, a, d, p)) out.append(x).append(' ');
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

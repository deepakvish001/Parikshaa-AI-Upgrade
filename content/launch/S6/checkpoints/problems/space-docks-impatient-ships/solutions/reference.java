import java.io.*;
import java.util.*;

public class Main {
    // a[i] and d[i] describe ship i. Return {ships that leave, busiest dock}.
    static int[] portReport(int k, int w, int[] a, int[] d) {
        PriorityQueue<Integer> free = new PriorityQueue<>();
        PriorityQueue<long[]> busy = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        for (int i = 1; i <= k; i++) free.add(i);
        int[] served = new int[k + 1];
        int left = 0;
        for (int s = 0; s < a.length; s++) {
            while (!busy.isEmpty() && busy.peek()[0] <= a[s]) free.add((int) busy.poll()[1]);
            int dock;
            long end;
            if (!free.isEmpty()) {
                dock = free.poll();
                end = (long) a[s] + d[s];
            } else {
                if (busy.peek()[0] - a[s] > w) {
                    left++;
                    continue;
                }
                long[] top = busy.poll();
                dock = (int) top[1];
                end = top[0] + d[s];
            }
            busy.add(new long[] {end, dock});
            served[dock]++;  // viz: take
        }
        int best = 1;
        for (int i = 2; i <= k; i++)
            if (served[i] > served[best]) best = i;
        return new int[] {left, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), w = in.nextInt();
        int[] a = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        int[] res = portReport(k, w, a, d);
        System.out.println(res[0] + " " + res[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    // busy[i] = {p, a, e}. Return the earliest start or -1.
    static int earliestSlot(int n, int k, int d, int T, int[][] busy) {
        int[][] events = new int[2 * busy.length + 1][];
        int m = 0;
        for (int[] x : busy) {
            events[m++] = new int[] {x[1], 1};
            events[m++] = new int[] {x[2], -1};
        }
        events[m] = new int[] {T, 0};
        Arrays.sort(events, 0, m, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        int away = 0, last = 0, start = 0;
        for (int[] event : events) {
            int time = event[0];
            if (time > last) {
                if (n - away < k) start = time;
                else if (time - start >= d) return start;
                last = time;
            }
            away += event[1];  // viz: event
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), d = in.nextInt(), T = in.nextInt(), b = in.nextInt();
        int[][] busy = new int[b][3];
        for (int[] x : busy)
            for (int j = 0; j < 3; j++) x[j] = in.nextInt();
        System.out.println(earliestSlot(n, k, d, T, busy));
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

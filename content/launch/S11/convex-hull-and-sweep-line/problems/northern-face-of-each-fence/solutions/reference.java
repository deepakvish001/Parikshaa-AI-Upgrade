import java.io.*;
import java.util.*;

public class Main {
    static int[] seenLengths(long[] x1, long[] y1, long[] x2, long[] y2) {
        int n = x1.length;
        long[][] events = new long[2 * n][];
        for (int i = 0; i < n; i++) {
            events[2 * i] = new long[] {x1[i], 1, i};
            events[2 * i + 1] = new long[] {x2[i], 0, i};
        }
        java.util.Arrays.sort(events, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        int[] seen = new int[n];
        int[] order = new int[n];
        int size = 0;
        long last = 0;
        for (long[] e : events) {
            long x = e[0];
            boolean starts = e[1] == 1;
            int i = (int) e[2];
            if (size > 0) seen[order[size - 1]] += (int) (x - last);  // viz: stretch
            last = x;
            long px = starts ? x1[i] : x2[i], py = starts ? y1[i] : y2[i];
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2, j = order[mid];
                if ((x2[j] - x1[j]) * (py - y1[j]) - (y2[j] - y1[j]) * (px - x1[j]) > 0) lo = mid + 1;
                else hi = mid;
            }
            if (starts) {
                System.arraycopy(order, lo, order, lo + 1, size - lo);
                order[lo] = i;
                size++;
            } else {
                System.arraycopy(order, lo + 1, order, lo, size - lo - 1);
                size--;
            }
        }
        return seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x1 = new long[n], y1 = new long[n], x2 = new long[n], y2 = new long[n];
        for (int i = 0; i < n; i++) {
            x1[i] = in.nextLong();
            y1[i] = in.nextLong();
            x2[i] = in.nextLong();
            y2[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int value : seenLengths(x1, y1, x2, y2)) out.append(value).append(' ');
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

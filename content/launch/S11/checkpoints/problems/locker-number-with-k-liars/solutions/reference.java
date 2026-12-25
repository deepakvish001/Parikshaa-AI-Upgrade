import java.io.*;
import java.util.*;

public class Main {
    // statement i has kind t[i] and number x[i]. Return {count, smallest}.
    static long[] openLockers(long top, int k, int[] t, int[] x) {
        int lies = 0, size = 0;
        long[] events = new long[2 * t.length];
        for (int i = 0; i < t.length; i++) {
            if (t[i] == 1) {
                lies++;
                events[size++] = x[i] * 4L;
            } else if (t[i] == 2) {
                events[size++] = (x[i] + 1L) * 4 + 2;
            } else {
                events[size++] = x[i] * 4L + 2;
                events[size++] = (x[i] + 1L) * 4;
            }
        }
        Arrays.sort(events, 0, size);
        long total = 0, first = 0, start = 1;
        for (int i = 0; i <= size; i++) {
            long position = i < size ? events[i] / 4 : top + 1;
            long end = Math.min(position, top + 1);
            if (end > start) {
                if (lies == k) {  // viz: block
                    total += end - start;
                    if (first == 0) first = start;
                }
                start = end;
            }
            if (i < size) lies += events[i] % 4 == 2 ? 1 : -1;
        }
        return new long[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long top = in.nextLong();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n], x = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            x[i] = in.nextInt();
        }
        long[] answer = openLockers(top, k, t, x);
        System.out.println(answer[0] + " " + answer[1]);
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

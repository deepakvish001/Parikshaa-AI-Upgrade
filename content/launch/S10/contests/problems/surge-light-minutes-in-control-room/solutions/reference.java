import java.io.*;
import java.util.*;

public class Main {
    // times is sorted. Return {minutes with the light on, number of stretches}.
    static long[] surgeReport(long[] times, long w, int k) {
        long total = 0, stretches = 0, last = -1;
        for (int i = k - 1; i < times.length; i++) {
            long start = times[i], stop = times[i - k + 1] + w;  // viz: group
            if (start >= stop) continue;
            if (start > last) {
                stretches++;
                total += stop - start;
            } else {
                total += stop - last;
            }
            last = stop;  // viz: lit
        }
        return new long[] {total, stretches};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long w = in.nextLong();
        int k = in.nextInt();
        long[] times = new long[n];
        for (int i = 0; i < n; i++) times[i] = in.nextLong();
        long[] answer = surgeReport(times, w, k);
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

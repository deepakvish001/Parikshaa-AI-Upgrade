import java.io.*;
import java.util.*;

public class Main {
    // Round robin on a queue of (student, minutes left), with time jumps over rounds where nobody finishes.
    // The queue is two parallel rings: who[] and left[]. Times reach about 2 * 10^12, so they are long.
    static long[] finishTimes(long[] p, long s) {
        int n = p.length;
        long[] fin = new long[n];
        int cap = n + 1;
        int[] who = new int[cap];
        long[] left = new long[cap];
        int head = 0, size = 0;
        for (int i = 0; i < n; i++) {
            who[size] = i;
            left[size] = p[i];
            size++;
        }
        // Mistake: the clock is an int, so it wraps once the total passes 2147483647.
        int t = 0;
        while (size > 0) {
            int m = size;
            // k full rounds can be skipped: every student still needs more than k * s minutes after them.
            long k = Long.MAX_VALUE;
            for (int r = 0; r < m; r++) k = Math.min(k, (left[(head + r) % cap] - 1) / s);
            t += (int) (k * s * m);
            for (int r = 0; r < m; r++) {
                int i = who[head];
                long l = left[head] - k * s;
                head = (head + 1) % cap;
                size--;
                long use = Math.min(s, l);
                t += (int) use;
                if (l == use) {
                    fin[i] = t;
                } else {
                    int at = (head + size) % cap;
                    who[at] = i;
                    left[at] = l - use;
                    size++;
                }
            }
        }
        return fin;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        long[] fin = finishTimes(p, s);
        StringBuilder out = new StringBuilder();
        for (long f : fin) out.append(f).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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

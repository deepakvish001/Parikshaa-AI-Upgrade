import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest sweeps of length at most L that give plate i exactly a[i] bolts.
    static long fewestSweeps(long[] a, int L) {
        int n = a.length, head = 0, tail = 0;
        int[] from = new int[n];
        long[] many = new long[n];
        long active = 0, total = 0;
        for (int i = 0; i < n; i++) {
            while (head < tail && from[head] <= i - L) {
                active -= many[head++];  // viz: expire
            }
            while (active > a[i]) {
                long cut = Math.min(active - a[i], many[head]);
                many[head] -= cut;  // viz: stop
                active -= cut;
                if (many[head] == 0) head++;
            }
            if (a[i] > active) {
                from[tail] = i; many[tail++] = a[i] - active;  // viz: start
                total += a[i] - active;
                active = a[i];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(fewestSweeps(a, L));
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

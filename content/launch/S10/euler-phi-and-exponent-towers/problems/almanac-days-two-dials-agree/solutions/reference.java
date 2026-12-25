import java.io.*;
import java.util.*;

public class Main {
    static long agreeingDays(long a, int m, int c, long last) {
        int[] seen = new int[m];
        int[] powers = new int[m + 2];
        int size = 1;
        long v = a % m;
        while (seen[(int) v] == 0) {
            seen[(int) v] = size;
            powers[size++] = (int) v;
            v = v * a % m;
        }
        long start = seen[(int) v];
        long period = size - start;
        long count = 0;
        for (int n = 1; n < start && n <= last; n++)
            if (powers[n] == (n + (long) c) % m) count++;
        long g = period, other = m;
        while (other != 0) {
            long t = g % other;
            g = other;
            other = t;
        }
        long step = m / g;
        long x0 = 1, x1 = 0, r0 = period / g % step, r1 = step;
        while (r1 != 0) {
            long t = r0 / r1;
            long r = r0 - t * r1;
            r0 = r1;
            r1 = r;
            long x = x0 - t * x1;
            x0 = x1;
            x1 = x;
        }
        long inverse = ((x0 % step) + step) % step;
        for (int first = (int) start; first < size; first++) {
            long need = (((long) powers[first] - c - first) % m + m) % m;
            if (first > last || need % g != 0) continue;
            long k = need / g * inverse % step;
            long top = (last - first) / period;
            if (k <= top) count += (top - k) / step + 1;  // viz: class
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong();
        int m = in.nextInt();
        int c = in.nextInt();
        long last = in.nextLong();
        System.out.println(agreeingDays(a, m, c, last));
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

import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        return b == 0 ? a : common(b, a % b);
    }

    static long ringingSeconds(long T, long[] start, long[] period) {
        long[] firsts = new long[1 << start.length];
        long[] steps = new long[1 << start.length];
        int[] signs = new int[1 << start.length];
        steps[0] = 1;
        signs[0] = -1;
        int size = 1;
        long total = 0;
        for (int i = 0; i < start.length; i++) {
            long s = start[i], p = period[i];
            int before = size;
            for (int j = 0; j < before; j++) {
                long first = firsts[j], step = steps[j];
                int sign = signs[j];
                if (s > first) first += (s - first + step - 1) / step * step;
                long tries = 0;
                while (tries < p && first <= T && (first - s) % p != 0) {
                    first += step;
                    tries++;
                }
                if (tries == p || first > T) continue;
                long both = Math.min(step / common(step, p) * p, T + 1);
                total -= sign * ((T - first) / both + 1);  // viz: meet
                firsts[size] = first;
                steps[size] = both;
                signs[size++] = -sign;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long T = in.nextLong();
        long[] start = new long[k], period = new long[k];
        for (int i = 0; i < k; i++) {
            start[i] = in.nextLong();
            period[i] = in.nextLong();
        }
        System.out.println(ringingSeconds(T, start, period));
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

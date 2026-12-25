import java.io.*;
import java.util.*;

public class Main {
    // Return the n counts of turns (pair i = screws i and i+1), fewest in total, or an empty array if impossible.
    static long[] screwTurns(int n, long m, long[] a) {
        long[] c = new long[n];
        c[0] = (m - a[0]) % m;
        for (int i = 1; i < n; i++) {
            c[i] = ((-a[i] - c[i - 1]) % m + m) % m;  // viz: chain
        }
        long t = 0;
        if (n % 2 == 0) {
            if (c[n - 1] != 0) return new long[0];
            long[] up = new long[n / 2];
            long[] down = new long[n / 2];
            int size = 0;
            for (int i = 0; i < n; i += 2) up[i / 2] = c[i];
            for (int i = 1; i < n; i += 2)
                if (c[i] != 0) down[size++] = m - c[i];
            Arrays.sort(up);
            Arrays.sort(down, 0, size);
            int best = 0, p = 0;
            for (int j = 0; j < size; j++) {
                while (p < up.length && up[p] < down[j]) p++;
                if (p - j - 1 < best) {  // viz: try
                    best = p - j - 1;
                    t = down[j];
                }
            }
        } else {
            long bestSum = -1;
            for (long v : new long[] {c[n - 1], c[n - 1] + m}) {
                if (v % 2 != 0) continue;
                long sum = 0;
                for (int i = 0; i < n; i++) sum += value(c, i, v / 2, m);
                if (bestSum < 0 || sum < bestSum) {
                    bestSum = sum;
                    t = v / 2;
                }
            }
            if (bestSum < 0) return new long[0];
        }
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = value(c, i, t, m);
        return x;
    }

    static long value(long[] c, int i, long t, long m) {
        long v = i % 2 == 0 ? c[i] - t : c[i] + t;
        return (v % m + m) % m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cases = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (cases-- > 0) {
            int n = in.nextInt();
            long m = in.nextLong();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            long[] x = screwTurns(n, m, a);
            if (x.length == 0) out.append(-1);
            for (int i = 0; i < x.length; i++) out.append(i > 0 ? " " : "").append(x[i]);
            out.append('\n');
        }
        System.out.print(out);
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

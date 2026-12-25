import java.io.*;
import java.util.*;

public class Main {
    static long cut(long v, long mod) {
        return v < mod ? v : v % mod + mod;
    }

    // Return {H, mark}.
    static long[] steadyFloor(long a, long m) {
        long[] chain = new long[80];
        chain[0] = m;
        int size = 1;
        while (chain[size - 1] > 1) {
            long rest = chain[size - 1], phi = rest;
            for (long p = 2; p * p <= rest; p++) {
                if (rest % p != 0) continue;
                while (rest % p == 0) rest /= p;
                phi -= phi / p;
            }
            if (rest > 1) phi -= phi / rest;
            chain[size++] = phi;  // viz: chain
        }
        long[] row = new long[size];
        Arrays.fill(row, 1);
        long[] marks = new long[40];
        for (int floor = 0; floor < 40; floor++) {
            long[] fresh = new long[size];
            Arrays.fill(fresh, 1);
            for (int i = 0; i + 1 < size; i++) {
                long mod = chain[i], e = row[i + 1];
                long value = cut(1, mod), base = cut(a, mod);
                while (e > 0) {
                    if ((e & 1) == 1) value = cut(value * base, mod);
                    e >>= 1;
                    if (e > 0) base = cut(base * base, mod);
                }
                fresh[i] = value;
            }
            row = fresh;
            marks[floor] = row[0] % m;
        }
        int h = 40;
        while (h > 1 && marks[h - 2] == marks[39]) h--;
        return new long[] {h, marks[39]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long a = in.nextLong();
            long m = in.nextLong();
            long[] answer = steadyFloor(a, m);
            System.out.println(answer[0] + " " + answer[1]);
        }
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

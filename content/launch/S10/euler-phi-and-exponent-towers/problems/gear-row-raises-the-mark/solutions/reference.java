import java.io.*;
import java.util.*;

public class Main {
    static long cut(long v, long phi) {
        return v < phi ? v : v % phi + phi;
    }

    // jobs[j] is {1, i, e, 0} or {2, l, r, x}. Return the answers of the type 2 jobs.
    static ArrayList<Long> runGears(long m, long[] gears, long[][] jobs) {
        long phi = m, rest = m;
        for (long p = 2; p * p <= rest; p++) {
            if (rest % p != 0) continue;
            while (rest % p == 0) rest /= p;
            phi -= phi / p;
        }
        if (rest > 1) phi -= phi / rest;
        int size = 1;
        while (size < gears.length) size *= 2;
        long[] tree = new long[2 * size];
        Arrays.fill(tree, cut(1, phi));
        for (int i = 0; i < gears.length; i++) tree[size + i] = cut(gears[i], phi);
        for (int i = size - 1; i > 0; i--) {
            tree[i] = cut(tree[2 * i] * tree[2 * i + 1], phi);  // viz: build
        }
        ArrayList<Long> out = new ArrayList<>();
        for (long[] job : jobs) {
            if (job[0] == 1) {
                int i = size + (int) job[1] - 1;
                tree[i] = cut(job[2], phi);
                while (i > 1) {
                    i /= 2;
                    tree[i] = cut(tree[2 * i] * tree[2 * i + 1], phi);  // viz: change
                }
            } else {
                long power = cut(1, phi);
                for (int lo = size + (int) job[1] - 1, hi = size + (int) job[2]; lo < hi; lo /= 2, hi /= 2) {
                    if ((lo & 1) == 1) power = cut(power * tree[lo++], phi);
                    if ((hi & 1) == 1) power = cut(power * tree[--hi], phi);
                }
                long value = 1 % m, base = job[3];
                while (power > 0) {
                    if ((power & 1) == 1) value = value * base % m;
                    base = base * base % m;
                    power >>= 1;
                }
                out.add(value);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] gears = new long[n];
        for (int i = 0; i < n; i++) gears[i] = in.nextLong();
        long[][] jobs = new long[q][4];
        for (long[] job : jobs) {
            job[0] = in.nextLong();
            job[1] = in.nextLong();
            job[2] = in.nextLong();
            if (job[0] == 2) job[3] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long value : runGears(m, gears, jobs)) sb.append(value).append('\n');
        System.out.print(sb);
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] loopOf(int[] p, int start) {
        int size = 1;
        for (int x = p[start]; x != start; x = p[x]) size++;
        int[] seats = new int[size];
        seats[0] = start;
        for (int i = 1; i < size; i++) seats[i] = p[seats[i - 1]];  // viz: walk
        return seats;
    }
    static long inverseOf(long a, long m) {
        long r0 = m, r1 = a % m, s0 = 0, s1 = 1;
        while (r1 != 0) {
            long q = r0 / r1;
            long r = r0 - q * r1; r0 = r1; r1 = r;
            long s = s0 - q * s1; s0 = s1; s1 = s;
        }
        return (s0 % m + m) % m;
    }

    // p[i] for i = 1..n is the seat after seat i. Return the whistles or -1.
    static long firstWhistle(int[] p, int a, int b) {
        int n = p.length - 1;
        int[] first = loopOf(p, a);
        int size1 = first.length;
        for (int gap = 0; gap < size1; gap++) {
            if (first[gap] != b) continue;
            for (int t = 0; t < size1; t++)
                if (Math.abs(first[t] - first[(t + gap) % size1]) == 1) return t;
            return -1;
        }
        int[] second = loopOf(p, b);
        int size2 = second.length;
        int[] where = new int[n + 2];
        Arrays.fill(where, -1);
        for (int i = 0; i < size2; i++) where[second[i]] = i;
        long g = size1, rest = size2;
        while (rest != 0) {
            long r = g % rest;
            g = rest;
            rest = r;
        }
        long mod = size2 / g;
        long inverse = inverseOf(size1 / g, mod);
        long best = -1;
        for (int u = 0; u < size1; u++) {
            for (int y = first[u] - 1; y <= first[u] + 1; y += 2) {
                if (where[y] >= 0) {  // viz: near
                    long diff = where[y] - u;
                    if (diff % g == 0) {
                        long k = ((diff / g % mod + mod) % mod) * inverse % mod;
                        long t = u + size1 * k;
                        if (best < 0 || t < best) best = t;
                    }
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        System.out.println(firstWhistle(p, a, b));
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

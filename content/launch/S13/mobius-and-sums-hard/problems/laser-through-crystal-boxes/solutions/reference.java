import java.io.*;
import java.util.*;

public class Main {
    static long root(long x) {
        long r = (long) Math.sqrt((double) x);
        while (r * r > x) r--;
        while ((r + 1) * (r + 1) <= x) r++;
        return r;
    }

    // ordered triples with product at most m, counted from sorted ones
    static long triples(long m) {
        long found = 0;
        for (long a = 1; a * a * a <= m; a++) {
            long q = m / a, r = root(q), inner = 0;
            for (long b = a + 1; b <= r; b++) inner += q / b - b;
            found += 6 * inner + 3 * (q / a - a) + 3 * (r - a) + 1;
        }
        return found;
    }

    // Return the total number of lit cells over all boxes with a * b * c <= n.
    static long litCells(long n) {
        long total = 0;
        for (long a = 1; a * a * a <= n; a++) {
            long q = n / a, r = root(q), part = 0;
            for (long b = a + 1; b <= r; b++) {
                long c = q / b;
                part += 2 * (a + b) * (c - b) + c * (c + 1) - b * (b + 1);
            }
            long d = q / a;
            part += 2 * a * (d - a) + (d * (d + 1) - a * (a + 1)) / 2;
            part += (r - a) * a + r * (r + 1) - a * (a + 1) + a;
            total += 3 * part;  // viz: sides
        }
        int top = (int) root(n);
        long[] phi = new long[top + 1];
        for (int i = 0; i <= top; i++) phi[i] = i;
        for (int p = 2; p <= top; p++) {
            if (phi[p] != p) continue;
            for (int j = p; j <= top; j += p) phi[j] -= phi[j] / p;
        }
        for (int g = 1; g <= top; g++) {
            total -= 3 * phi[g] * triples(n / ((long) g * g));  // viz: two
        }
        for (int g = 1; (long) g * g * g <= n; g++) {
            total += phi[g] * triples(n / ((long) g * g * g));  // viz: three
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(litCells(in.nextLong()));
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

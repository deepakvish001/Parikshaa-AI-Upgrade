import java.io.*;
import java.util.*;

public class Main {
    static int[] parent;
    static long[] mulBy, addBy;
    static long p, fa, fb;
    static int find(int x) {
        fa = 1;
        fb = 0;
        while (parent[x] != x) {
            fb = (fa * addBy[x] + fb) % p;
            fa = fa * mulBy[x] % p;
            x = parent[x];
        }
        return x;
    }
    static long inverseOf(long x) {
        long r = 1, e = p - 2;
        for (; e > 0; e >>= 1, x = x * x % p)
            if ((e & 1) == 1) r = r * x % p;
        return r;
    }

    // notes holds {1, a, b, r, s} or {2, a, 0, 0, 0}. Return one number per note, then the number of ways.
    static long[] coinCodes(int n, long prime, int[][] notes) {
        p = prime;
        parent = new int[n + 1];
        mulBy = new long[n + 1];
        addBy = new long[n + 1];
        int[] size = new int[n + 1];
        long[] pin = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            mulBy[i] = 1;
            size[i] = 1;
            pin[i] = -1;
        }
        long[] out = new long[notes.length + 1];
        for (int t = 0; t < notes.length; t++) {
            int u = notes[t][1], v = notes[t][2];
            long r = notes[t][3], s = notes[t][4];
            if (notes[t][0] == 2) {
                int root = find(u);
                out[t] = pin[root] < 0 ? -1 : (fa * pin[root] + fb) % p;  // viz: ask
                continue;
            }
            int ru = find(u);
            long au = fa, bu = fb;
            int rv = find(v);
            long av = fa, bv = fb;
            if (ru == rv) {
                long k = ((av - r * au) % p + p) % p;
                long c = ((r * bu + s - bv) % p + p) % p;
                boolean ok = k != 0 || c == 0;
                if (k != 0) {
                    long x = c * inverseOf(k) % p;
                    ok = pin[ru] < 0 || pin[ru] == x;
                    if (ok) pin[ru] = x;
                }
                out[t] = ok ? 1 : 0;  // viz: loop
                continue;
            }
            long back = inverseOf(av);
            long m = back * r % p * au % p;
            long h = back * (((r * bu + s - bv) % p + p) % p) % p;
            if (pin[ru] >= 0 && pin[rv] >= 0 && (m * pin[ru] + h) % p != pin[rv]) {
                out[t] = 0;
                continue;
            }
            if (size[ru] < size[rv]) {
                m = inverseOf(m);
                h = (p - h * m % p) % p;
                int swapped = ru; ru = rv; rv = swapped;
            }
            parent[rv] = ru;
            mulBy[rv] = m;
            addBy[rv] = h;
            size[ru] += size[rv];
            if (pin[ru] < 0 && pin[rv] >= 0) pin[ru] = (pin[rv] - h + p) % p * inverseOf(m) % p;
            out[t] = 1;  // viz: join
        }
        int free = 0;
        for (int i = 1; i <= n; i++)
            if (parent[i] == i && pin[i] < 0) free++;
        long ways = 1;
        for (int i = 0; i < free; i++) ways = ways * p % 1000000007L;
        out[notes.length] = ways;
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long prime = in.nextLong();
        int[][] notes = new int[q][5];
        for (int[] note : notes) {
            note[0] = in.nextInt();
            note[1] = in.nextInt();
            if (note[0] == 1)
                for (int j = 2; j < 5; j++) note[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : coinCodes(n, prime, notes)) text.append(x).append('\n');
        System.out.print(text);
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

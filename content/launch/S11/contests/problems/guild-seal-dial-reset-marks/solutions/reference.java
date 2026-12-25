import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e, long p) {
        long r = 1 % p;
        for (; e > 0; e >>= 1, b = b * b % p)
            if ((e & 1) == 1) r = r * b % p;
        return r;
    }

    static int[] keys, vals;
    static int mask;
    static long p, step, back;

    static int slot(long y) {
        int h = (int) ((y * 0x9E3779B1L) >>> 7) & mask;
        while (keys[h] != 0 && keys[h] != (int) y) h = (h + 1) & mask;
        return h;
    }

    static long logOf(long y) {
        for (long giant = 0; ; giant++) {
            int h = slot(y);
            if (keys[h] != 0) return giant * step + vals[h];
            y = y * back % p;
        }
    }

    // marks holds pairs {s, t}. Return the number after T nights.
    static long dialAfter(long mod, long a, long x, long T, long[][] marks) {
        p = mod;
        long order = p - 1, rest = order;
        long[] primes = new long[64];
        int count = 0;
        for (long q = 2; q * q <= rest; q++) {
            if (rest % q != 0) continue;
            primes[count++] = q;
            while (rest % q == 0) rest /= q;
        }
        if (rest > 1) primes[count++] = rest;
        long g = 1;
        for (boolean bad = true; bad; ) {
            bad = false;
            for (int i = 0; i < count; i++)
                if (power(g, order / primes[i], p) == 1) bad = true;
            if (bad) g++;
        }
        int k = marks.length;
        step = Math.min(order, (long) Math.sqrt((double) order * (2 * k + 2)) + 1);
        int size = 1;
        while (size < 2 * step) size *= 2;
        keys = new int[size];
        vals = new int[size];
        mask = size - 1;
        long value = 1;
        for (int i = 0; i < step; i++) {
            int h = slot(value);
            keys[h] = (int) value;
            vals[h] = i;
            value = value * g % p;
        }
        back = power(value, p - 2, p);
        long alpha = logOf(a);
        long u = alpha, w = order;
        while (w != 0) {
            long t = u % w;
            u = w;
            w = t;
        }
        long common = u, length = order / common;
        u = alpha / common % length;
        w = length;
        long s0 = 1, s1 = 0;
        while (w != 0) {
            long t = u / w;
            long r = u - t * w;
            u = w;
            w = r;
            r = s0 - t * s1;
            s0 = s1;
            s1 = r;
        }
        long inverse = (s0 % length + length) % length;
        HashMap<Long, ArrayList<long[]>> groups = new HashMap<>();
        for (int i = 0; i < k; i++) {
            long l = logOf(marks[i][0]);
            groups.computeIfAbsent(l % common, key -> new ArrayList<>()).add(new long[] {l / common % length * inverse % length, i});
        }
        for (ArrayList<long[]> group : groups.values()) group.sort((m, n) -> Long.compare(m[0], n[0]));
        long[] starts = new long[k + 1];
        starts[0] = x;
        for (int i = 0; i < k; i++) starts[i + 1] = marks[i][1];
        int[] next = new int[k + 1];
        long[] far = new long[k + 1];
        for (int j = 0; j <= k; j++) {
            long l = logOf(starts[j]);
            long pos = l / common % length * inverse % length;
            ArrayList<long[]> group = groups.get(l % common);
            next[j] = -1;
            if (group == null) continue;
            int low = 0, high = group.size();
            while (low < high) {
                int mid = (low + high) / 2;
                if (group.get(mid)[0] < pos) low = mid + 1;
                else high = mid;
            }
            long[] found = group.get(low % group.size());
            next[j] = (int) found[1];
            far[j] = (found[0] - pos + length) % length;
        }
        int cur = 0;
        long[] seen = new long[k + 1];
        Arrays.fill(seen, -1);
        while (true) {
            int mark = next[cur];
            long dist = far[cur];  // viz: look
            if (mark < 0 || T <= dist) break;
            if (seen[cur] >= 0) {
                T %= seen[cur] - T;
                Arrays.fill(seen, -1);
                if (T <= dist) break;
            }
            seen[cur] = T;
            T -= dist + 1;
            cur = mark + 1;
        }
        return starts[cur] * power(a, T % order, p) % p;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long mod = in.nextLong(), a = in.nextLong(), x = in.nextLong(), T = in.nextLong();
        int k = in.nextInt();
        long[][] marks = new long[k][2];
        for (int i = 0; i < k; i++) {
            marks[i][0] = in.nextLong();
            marks[i][1] = in.nextLong();
        }
        System.out.println(dialAfter(mod, a, x, T, marks));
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

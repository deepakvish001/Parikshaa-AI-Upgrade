import java.io.*;
import java.util.*;

public class Main {
    static int houses;
    static long[] w0;
    static long[] w1;
    static long[] w2;
    static long[] e0;
    static long[] e1;
    static long[] e2;

    /* From house s on the daily walk grows by a + b * i. All numbers are doubled to stay whole. */
    static void startLine(int s, long a, long b, int t) {
        long k = s - 1, f2 = b, f1 = 2 * a + b, f0 = -k * (f1 + b * k);
        for (int i = s; i <= houses; i += i & -i) {
            w0[i] += f0;
            w1[i] += f1;
            w2[i] += f2;
            e0[i] += f0 * t;
            e1[i] += f1 * t;
            e2[i] += f2 * t;
        }
    }

    /* Houses u..v-1: up from counter u, then down to counter v (u = 0 or v = houses + 1: no counter there). */
    static void between(int u, int xu, int v, int xv, int sign, int t) {
        if (u == 0) {
            startLine(1, sign * (xv + v), -sign, t);
            startLine(v, -sign * (xv + v), sign, t);
        } else if (v > houses) {
            startLine(u, sign * (xu - u), sign, t);
        } else {
            int m = (xv + v - xu + u) / 2 + 1;  /* the first house that prefers v */
            startLine(u, sign * (xu - u), sign, t);
            startLine(m, sign * (xv + v - xu + u), -2 * sign, t);
            startLine(v, -sign * (xv + v), sign, t);
        }
    }

    /* What the houses 1..y have walked on the days 1..t. */
    static long walked(int y, int t) {
        long a = 0, b = 0, c = 0, d = 0, e = 0, f = 0;
        for (int i = y; i > 0; i &= i - 1) {
            a += w0[i];
            b += w1[i];
            c += w2[i];
            d += e0[i];
            e += e1[i];
            f += e2[i];
        }
        return ((a + y * (b + y * c)) * (t + 1) - (d + y * (e + y * f))) / 2;
    }

    /* The first place in the sorted a[0..m-1] with a value of at least x. */
    static int lowerBound(int[] a, int m, int x) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) >> 1;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Each event is {1, p, x} or {2, l, r}, one a day. Return the answers.
    static long[] walkingTotal(int n, int[][] events) {
        int q = events.length;
        houses = n;
        w0 = new long[n + 2];
        w1 = new long[n + 2];
        w2 = new long[n + 2];
        e0 = new long[n + 2];
        e1 = new long[n + 2];
        e2 = new long[n + 2];
        int[] place = new int[q + 3];
        int[] extra = new int[q + 3];
        place[1] = n + 1;
        int m = 2;  // the useful counters from left to right, with a wall on both sides
        long[] out = new long[q];
        int used = 0;
        for (int t = 1; t <= q; t++) {
            int p = events[t - 1][1], x = events[t - 1][2];  // viz: event
            if (events[t - 1][0] == 2) {
                out[used++] = walked(x, t) - walked(p - 1, t);
                continue;
            }
            int i = lowerBound(place, m, p);
            if (place[i] <= n && extra[i] + place[i] - p <= x) continue;
            if (place[i - 1] > 0 && extra[i - 1] + p - place[i - 1] <= x) continue;
            int lo = i - 1, hi = i;
            while (place[lo] > 0 && x + p - place[lo] <= extra[lo]) lo--;
            while (place[hi] <= n && x + place[hi] - p <= extra[hi]) hi++;
            for (int j = lo; j < hi; j++) {
                if (place[j] > 0 || place[j + 1] <= n) between(place[j], extra[j], place[j + 1], extra[j + 1], -1, t);
            }
            between(place[lo], extra[lo], p, x, 1, t);
            between(p, x, place[hi], extra[hi], 1, t);
            System.arraycopy(place, hi, place, lo + 2, m - hi);
            System.arraycopy(extra, hi, extra, lo + 2, m - hi);
            m += lo + 2 - hi;
            place[lo + 1] = p;
            extra[lo + 1] = x;
        }
        return Arrays.copyOf(out, used);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : walkingTotal(n, events)) text.append(x).append('\n');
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

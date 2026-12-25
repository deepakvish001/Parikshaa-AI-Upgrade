import java.io.*;
import java.util.*;

public class Main {
    static int leaves;
    static int height;
    static int[] colour;
    static int[] step;
    static int[] turn;
    static long[] own;
    static long[] c0;
    static long[] c1;
    static long[] c2;
    static long[] debt;
    static long[] d0;
    static long[] d1;
    static long[] d2;

    /* Turns all signals of block x by k steps. A start of colour 0, 1, 2 adds a, b, c to the debt. */
    static void turnBlock(int x, int k, long a, long b, long c) {
        long p = c0[x], q = c1[x], r = c2[x];
        debt[x] += p * a + q * b + r * c;
        if (x >= leaves) {
            int i = x - leaves;
            own[i] += colour[i] == 0 ? a : colour[i] == 1 ? b : c;
            colour[i] = (colour[i] + k) % 3;
        }
        int s = turn[x];
        if (s == 0) {
            d0[x] += a;
            d1[x] += b;
            d2[x] += c;
        } else if (s == 1) {
            d0[x] += b;
            d1[x] += c;
            d2[x] += a;
        } else {
            d0[x] += c;
            d1[x] += a;
            d2[x] += b;
        }
        if (k == 1) {
            c0[x] = r;
            c1[x] = p;
            c2[x] = q;
        } else if (k == 2) {
            c0[x] = q;
            c1[x] = r;
            c2[x] = p;
        }
        turn[x] = (s + k) % 3;
    }

    static void pull(int x) {
        c0[x] = c0[2 * x] + c0[2 * x + 1];
        c1[x] = c1[2 * x] + c1[2 * x + 1];
        c2[x] = c2[2 * x] + c2[2 * x + 1];
        debt[x] = debt[2 * x] + debt[2 * x + 1];
    }

    static void pushPath(int leaf) {
        for (int h = height; h > 0; h--) {
            int x = leaf >> h;
            turnBlock(2 * x, turn[x], d0[x], d1[x], d2[x]);
            turnBlock(2 * x + 1, turn[x], d0[x], d1[x], d2[x]);
            turn[x] = 0;
            d0[x] = 0;
            d1[x] = 0;
            d2[x] = 0;
        }
    }

    /* Signal i is a start if its colour differs from that of signal i - 1. */
    static void setStep(int i, int value, int t) {
        int change = (value != 0 ? 1 : 0) - (step[i] != 0 ? 1 : 0), x = leaves + i;
        step[i] = value;
        if (colour[i] == 0) c0[x] += change;
        if (colour[i] == 2) c2[x] += change;
        if (colour[i] == 1) {
            c1[x] += change;
            debt[x] += (long)change * t;
        }
    }

    // lights: "R", "G" or "Y" of signals 1..n. Each event is {1, t, l, r, k} or {2, t, l, r, 0}. Return the answers.
    static long[] greenWaves(String lights, int[][] events) {
        int n = lights.length(), q = events.length;
        leaves = 2;
        height = 1;
        while (leaves < n + 2) {
            leaves *= 2;
            height++;
        }
        colour = new int[leaves];
        step = new int[leaves];
        Arrays.fill(step, 1);
        own = new long[leaves];
        turn = new int[2 * leaves];
        c0 = new long[2 * leaves];
        c1 = new long[2 * leaves];
        c2 = new long[2 * leaves];
        debt = new long[2 * leaves];
        d0 = new long[2 * leaves];
        d1 = new long[2 * leaves];
        d2 = new long[2 * leaves];
        for (int i = 1; i <= n; i++) {
            colour[i] = lights.charAt(i - 1) == 'R' ? 0 : lights.charAt(i - 1) == 'G' ? 1 : 2;
            if (i > 1) step[i] = (colour[i] - colour[i - 1] + 3) % 3;
            if (step[i] != 0 && colour[i] == 0) c0[leaves + i] = 1;
            if (step[i] != 0 && colour[i] == 1) c1[leaves + i] = 1;
            if (step[i] != 0 && colour[i] == 2) c2[leaves + i] = 1;
        }
        for (int x = leaves - 1; x > 0; x--) pull(x);
        long[] out = new long[q];
        int used = 0;
        for (int e = 0; e < q; e++) {
            int t = events[e][1], l = events[e][2], r = events[e][3];  // viz: event
            int a = leaves + l, b = leaves + r + 1;
            pushPath(a);
            pushPath(b);
            if (events[e][0] == 1) {
                int k = events[e][4];
                if (l > 1) setStep(l, (step[l] + k) % 3, t);
                if (r < n) setStep(r + 1, (step[r + 1] - k + 3) % 3, t);
                int one = k == 1 ? t : 0, two = k == 1 ? 0 : t;
                turnBlock(a, k, one, -t, two);
                while (a > 1) {
                    if ((a ^ b) != 1 && a != b) {
                        if (a % 2 == 0) turnBlock(a + 1, k, one, -t, two);
                        if (b % 2 == 1) turnBlock(b - 1, k, one, -t, two);
                    }
                    a >>= 1;
                    b >>= 1;
                    pull(a);
                    pull(b);
                }
            } else {
                long green = colour[l] == 1 ? 1 : 0;
                long late = own[l];
                while ((a ^ b) != 1) {
                    if (a % 2 == 0) {
                        green += c1[a + 1];
                        late += debt[a + 1];
                    }
                    if (b % 2 == 1) {
                        green += c1[b - 1];
                        late += debt[b - 1];
                    }
                    a >>= 1;
                    b >>= 1;
                }
                out[used++] = green * t - late;
            }
        }
        return Arrays.copyOf(out, used);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String lights = in.next();
        int[][] events = new int[q][5];
        for (int[] e : events) {
            for (int j = 0; j < 4; j++) e[j] = in.nextInt();
            if (e[0] == 1) e[4] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : greenWaves(lights, events)) text.append(x).append('\n');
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

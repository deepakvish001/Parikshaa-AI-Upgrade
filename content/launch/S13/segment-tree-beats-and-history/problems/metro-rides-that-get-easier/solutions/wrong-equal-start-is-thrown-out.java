import java.io.*;
import java.util.*;

public class Main {
    static int total;
    static long[] weighted;
    static int[] add;
    static long[] plain;
    static long[] heavy;

    /* Adds v to add[d] and keeps all the sums. */
    static void put(int d, int v) {
        add[d] += v;
        total += v;
        weighted[0] += (long)v * d;
        plain[d >> 9] += v;
        heavy[d >> 9] += (long)v * d;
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

    // crowd[0] is station 1. Each question is {l, r}. Return the answers in their order.
    static long[] easyRides(int[] crowd, int[][] questions) {
        int n = crowd.length, q = questions.length;
        int[] boards = new int[n + 1];
        int[] calm = new int[n + 1];
        int[] first = new int[n];
        int[] after = new int[q];
        add = new int[n + 1];
        plain = new long[(n >> 9) + 1];
        heavy = new long[(n >> 9) + 1];
        weighted = new long[1];
        total = 0;
        long[] closed = new long[n];
        long[] closedBlock = new long[(n >> 9) + 1];
        long[] out = new long[q];
        for (int j = 0; j < q; j++) {
            int r = questions[j][1] - 1;
            after[j] = first[r];
            first[r] = j + 1;
        }
        int m = 0, c = 0;
        long closedTotal = 0;
        for (int r = 0; r < n; r++) {
            int x = crowd[r];
            while (c > 0 && crowd[calm[c - 1]] >= x) c--;
            int before = c > 0 ? calm[c - 1] : -1;
            calm[c++] = r;
            while (m > 0 && crowd[boards[m - 1]] <= x) {
                m--;
                int i = boards[m];
                closed[i] = total;
                closedBlock[i >> 9] += total;
                closedTotal += total;
                put(m, -add[m]);
            }
            int d = lowerBound(boards, m, before + 1);
            if (d < m) put(d, 1);
            boards[m] = r;  // viz: ride
            put(m, -total);  // station r starts with 0 rides
            m++;
            for (int j = first[r] - 1; j >= 0; j = after[j] - 1) {
                int l = questions[j][0] - 1;
                long answer = closedTotal, left = 0, leftHeavy = 0;
                for (int k = 0; k < l >> 9; k++) answer -= closedBlock[k];
                for (int i = (l >> 9) << 9; i < l; i++) answer -= closed[i];
                int s = lowerBound(boards, m, l);
                for (int k = 0; k < s >> 9; k++) {
                    left += plain[k];
                    leftHeavy += heavy[k];
                }
                for (int i = (s >> 9) << 9; i < s; i++) {
                    left += add[i];
                    leftHeavy += (long)add[i] * i;
                }
                out[j] = answer + left * (m - s) + (total - left) * m - (weighted[0] - leftHeavy);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] crowd = new int[n];
        for (int i = 0; i < n; i++) crowd[i] = in.nextInt();
        int[][] questions = new int[q][2];
        for (int[] e : questions) {
            for (int j = 0; j < 2; j++) e[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : easyRides(crowd, questions)) text.append(x).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static long[] total, top;

    static void add(int day, long change) {
        int p = day + size;
        total[p] = (int) (total[p] + change);
        top[p] = Math.max(0, total[p]);
        for (p /= 2; p >= 1; p /= 2) {
            total[p] = (int) (total[2 * p] + total[2 * p + 1]);
            top[p] = Math.max(top[2 * p], total[2 * p] + top[2 * p + 1]);
        }
    }

    // Drill j belongs to company owner[j] and runs from day a[j] to day b[j]. Return the largest value.
    static long bestVisit(int days, long fee, long[] w, int[] owner, int[] a, int[] b) {
        size = 1;
        while (size < days + 2) size *= 2;
        total = new long[2 * size];
        top = new long[2 * size];
        int n = a.length;
        int[] head = new int[days + 1], nextOne = new int[n];
        Arrays.fill(head, -1);
        for (int j = 0; j < n; j++) {
            nextOne[j] = head[a[j]];
            head[a[j]] = j;
        }
        int[] first = new int[w.length], second = new int[w.length];
        Arrays.fill(first, days + 1);
        Arrays.fill(second, days + 1);
        long best = 0;
        for (int left = days; left >= 1; left--) {
            add(left, -fee);
            for (int j = head[left]; j >= 0; j = nextOne[j]) {
                int c = owner[j], end = b[j], r1 = first[c], r2 = second[c];
                if (end < r1) {
                    add(end, w[c]);
                    add(r1, -2 * w[c]);
                    add(r2, w[c]);
                } else if (end < r2) {
                    add(end, -w[c]);
                    add(r2, w[c]);
                }
                first[c] = Math.min(end, r1); second[c] = Math.min(Math.max(end, r1), r2);  // viz: drill
            }
            best = Math.max(best, top[1]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int days = in.nextInt();
        long fee = in.nextLong();
        int m = in.nextInt(), n = 0;
        long[] w = new long[m];
        int[] owner = new int[60001], a = new int[60001], b = new int[60001];
        for (int c = 0; c < m; c++) {
            w[c] = in.nextLong();
            int k = in.nextInt();
            for (int i = 0; i < k; i++) {
                owner[n] = c;
                a[n] = in.nextInt();
                b[n++] = in.nextInt();
            }
        }
        System.out.println(bestVisit(days, fee, w, Arrays.copyOf(owner, n), Arrays.copyOf(a, n), Arrays.copyOf(b, n)));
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

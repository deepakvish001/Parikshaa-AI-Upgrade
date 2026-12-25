import java.io.*;
import java.util.*;

public class Main {
    // maker[i] is the company of signal i + 1; a ride is {l, r, a, b}. Return the answers in order.
    static int[] signalsChecked(int n, int[] maker, int[][] rides) {
        int[] size = new int[n + 1];
        for (int x : maker) size[x]++;
        int[][] where = new int[n + 1][];
        for (int x = 0; x <= n; x++) where[x] = new int[size[x]];
        int[] filled = new int[n + 1];
        for (int i = 0; i < n; i++) where[maker[i]][filled[maker[i]]++] = i + 1;
        int q = rides.length;
        long[] order = new long[q];
        for (int x = 0; x < q; x++) {
            int a = rides[x][2], b = rides[x][3];
            if (size[a] > size[b] || (size[a] == size[b] && a > b)) {
                int t = a;
                a = b;
                b = t;
            }
            order[x] = ((long) a * (n + 1) + b) * q + x;
        }
        Arrays.sort(order);
        int[] answers = new int[q], spot = new int[n], gaps = new int[n];
        long done = -1;
        for (long code : order) {
            int number = (int) (code % q);
            long pair = code / q;
            int few = (int) (pair / (n + 1)), many = (int) (pair % (n + 1));
            int[] small = where[few], large = where[many];
            if (pair != done) {
                done = pair;
                int full = 0, before = 0;
                for (int t = 0; t < small.length; t++) {
                    int here = firstFrom(large, small[t]);  // viz: place
                    if (here != before) {
                        full++;
                        before = here;
                    }
                    spot[t] = here;
                    gaps[t] = full;
                }
            }
            int l = rides[number][0], r = rides[number][1], a = rides[number][2];
            int left = firstFrom(large, l), right = firstFrom(large, r + 1);
            int i = firstFrom(small, l), j = firstFrom(small, r + 1) - 1;
            if (i > j) {
                answers[number] = a == many && left < right ? 1 : 0;
                continue;
            }
            boolean starts = left < spot[i];
            int runs = 1 + 2 * (gaps[j] - gaps[i]) + (starts ? 1 : 0) + (spot[j] < right ? 1 : 0);
            int first = starts ? many : few;
            answers[number] = first == a ? runs : runs - 1;
        }
        return answers;
    }

    static int firstFrom(int[] list, int x) {
        int lo = 0, hi = list.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (list[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] maker = new int[n];
        for (int i = 0; i < n; i++) maker[i] = in.nextInt();
        int[][] rides = new int[q][4];
        for (int[] x : rides) {
            for (int j = 0; j < 4; j++) x[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : signalsChecked(n, maker, rides)) out.append(x).append('\n');
        System.out.print(out);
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

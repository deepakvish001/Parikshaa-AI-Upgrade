import java.io.*;
import java.util.*;

public class Main {
    static long[] solveFee(int n, int[] x, int[] w, int[] d, long fee) {
        long[] slope = new long[n], base = new long[n], runsAt = new long[n], start = new long[n];
        int head = 0, tail = 0;
        long cost = 0, runs = 0, hoses = 0, moment = 0;
        for (int j = 0; j < n; j++) {
            long here = x[j];
            long high = cost + d[j] + fee + here * hoses - moment;
            long more = runs + 1, begin = 0;
            while (tail > head) {
                long gap = here - slope[tail - 1], diff = high - base[tail - 1];
                begin = more < runsAt[tail - 1] ? Math.floorDiv(diff + gap - 1, gap) : Math.floorDiv(diff, gap) + 1;
                if (begin > start[tail - 1]) break;
                tail--;
                begin = 0;
            }
            slope[tail] = here;
            base[tail] = high;
            runsAt[tail] = more;
            start[tail] = begin;
            tail++;
            hoses += w[j];
            moment += w[j] * here;
            while (head + 1 < tail && start[head + 1] <= hoses) head++;
            cost = base[head] - slope[head] * hoses + moment;
            runs = runsAt[head];
        }
        return new long[] {cost, runs};
    }

    // x, w, d are indexed from 0. Return the smallest total cost.
    static long cheapestWells(int n, int k, int[] x, int[] w, int[] d) {
        long low = -2000000000L, high = 60000000000L;
        while (low < high) {
            long mid = Math.floorDiv(low + high, 2L);
            long runs = solveFee(n, x, w, d, mid)[1];  // viz: fee
            if (runs <= k) high = mid;
            else low = mid + 1;
        }
        return solveFee(n, x, w, d, low)[0] - low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] x = new int[n], w = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            w[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(cheapestWells(n, k, x, w, d));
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

import java.io.*;
import java.util.*;

public class Main {
    static int upTo(int[] a, int size, int x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Booking i wants [start[i], end[i]], pays pay[i] and goes in direction way[i]. Return the largest total pay.
    static long bestPay(int n, int gap, int[] start, int[] end, int[] pay, int[] way) {
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) end[i] * 100000 + i;
        Arrays.sort(order);
        int[][] ends = new int[2][n];
        long[][] tops = new long[2][n + 1];
        int[] size = new int[2];
        long answer = 0;
        for (long key : order) {
            int i = (int) (key % 100000);
            int w = way[i];
            long same = tops[w][upTo(ends[w], size[w], start[i])];
            long other = tops[1 - w][upTo(ends[1 - w], size[1 - w], start[i] - gap)];
            long total = Math.max(same, other) + pay[i];
            ends[w][size[w]] = end[i];
            tops[w][size[w] + 1] = Math.max(tops[w][size[w]], total);  // viz: take
            size[w]++;
            answer = Math.max(answer, total);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int gap = in.nextInt();
        int[] start = new int[n];
        int[] end = new int[n];
        int[] pay = new int[n];
        int[] way = new int[n];
        for (int i = 0; i < n; i++) {
            start[i] = in.nextInt();
            end[i] = in.nextInt();
            pay[i] = in.nextInt();
            way[i] = in.nextInt();
        }
        System.out.println(bestPay(n, gap, start, end, pay, way));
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

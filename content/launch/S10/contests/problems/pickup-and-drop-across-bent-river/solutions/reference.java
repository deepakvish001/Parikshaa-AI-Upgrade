import java.io.*;
import java.util.*;

public class Main {
    static int sideOf(long[][] river, long px, long py) {
        int lo = 0, hi = river.length - 2;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (river[mid][0] <= px) lo = mid;
            else hi = mid - 1;
        }
        long ax = river[lo][0], ay = river[lo][1];
        long bx = river[lo + 1][0], by = river[lo + 1][1];
        long cross = (bx - ax) * (py - ay) - (by - ay) * (px - ax);  // viz: side
        return Long.signum(cross);
    }

    // river[i] = {x, y} from west to east; orders[i] = {px, py, dx, dy}.
    static int droneOrders(long[][] river, long[][] orders) {
        int total = 0;
        for (long[] order : orders) {
            int first = sideOf(river, order[0], order[1]);
            int second = sideOf(river, order[2], order[3]);
            if (first * second < 0) total++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[][] river = new long[k][2];
        for (int i = 0; i < k; i++) {
            river[i][0] = in.nextLong();
            river[i][1] = in.nextLong();
        }
        int n = in.nextInt();
        long[][] orders = new long[n][4];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 4; j++) orders[i][j] = in.nextLong();
        System.out.println(droneOrders(river, orders));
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

import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long[] vx, vy, pre, size;
    static int[] end, window;

    static boolean possible(long need) {
        int j = 0;
        for (int i = 0; i < 2 * n; i++) {
            if (j <= i) j = i + 1;
            long cap;
            while ((cap = pre[j] - pre[i] + vx[j] * vy[i] - vy[j] * vx[i]) < need) j++;
            end[i] = j;
            size[i] = cap;
        }
        int head = 0, tail = 0, k = 0;
        for (int i = 0; i < n; i++) {
            while (k < 2 * n && end[k] <= i + n) {
                while (tail > head && size[window[tail - 1]] >= size[k]) tail--;
                window[tail++] = k++;
            }
            while (tail > head && window[head] < end[i]) head++;
            if (tail > head && size[i] + size[window[head]] <= pre[n] - need) return true;
        }
        return false;
    }

    // corners[i] = {x, y}, counter-clockwise. Return twice the area of the smallest room.
    static long bestSmallestRoom(long[][] corners) {
        n = corners.length;
        vx = new long[3 * n];
        vy = new long[3 * n];
        pre = new long[3 * n];
        size = new long[2 * n];
        end = new int[2 * n];
        window = new int[2 * n];
        for (int i = 0; i < 3 * n; i++) {
            vx[i] = corners[i % n][0] - corners[0][0];
            vy[i] = corners[i % n][1] - corners[0][1];
        }
        for (int i = 0; i + 1 < 3 * n; i++) pre[i + 1] = pre[i] + vx[i] * vy[i + 1] - vy[i] * vx[i + 1];
        long low = 1, high = pre[n] / 3;
        while (low < high) {
            long mid = (low + high + 1) / 2;
            if (possible(mid)) {
                low = mid;  // viz: up
            } else {
                high = mid - 1;  // viz: down
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt();
        long[][] corners = new long[count][2];
        for (int i = 0; i < count; i++) {
            corners[i][0] = in.nextLong();
            corners[i][1] = in.nextLong();
        }
        System.out.println(bestSmallestRoom(corners));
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, height, now, later;

    static boolean reaches(int n, int k, int x) {
        boolean[] done = new boolean[2 * n + 2];
        int size = 0, more = 0;
        now[size++] = 2;
        for (int used = 0; used <= k && size > 0; used++) {
            more = 0;
            while (size > 0) {
                int s = now[--size];
                if (done[s]) continue;
                done[s] = true;  // viz: reach
                int gate = s / 2, helped = s % 2;
                if (gate == n) return true;
                for (int e = head[gate]; e >= 0; e = next[e]) {
                    if (height[e] <= x) now[size++] = 2 * to[e];
                    else if (helped == 0) later[more++] = 2 * to[e] + 1;
                }
            }
            int[] swap = now;
            now = later;
            later = swap;
            size = more;
        }
        return false;
    }

    // Each lane is {u, v, h}. Return the smallest strength or -1.
    static int leastStrength(int n, int k, int[][] lanes) {
        int m = lanes.length;
        head = new int[n + 1];
        next = new int[2 * m];
        to = new int[2 * m];
        height = new int[2 * m];
        now = new int[4 * m + 2];
        later = new int[4 * m + 2];
        Arrays.fill(head, -1);
        int[] values = new int[m + 1];
        int e = 0;
        for (int j = 0; j < m; j++) {
            values[j + 1] = lanes[j][2];
            for (int side = 0; side < 2; side++) {
                int from = lanes[j][side];
                to[e] = lanes[j][1 - side];
                height[e] = lanes[j][2];
                next[e] = head[from];
                head[from] = e++;
            }
        }
        Arrays.sort(values);
        int lo = 0, hi = values.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (reaches(n, k, values[mid])) hi = mid;
            else lo = mid + 1;
        }
        return lo < values.length ? values[lo] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        int[][] lanes = new int[m][3];
        for (int j = 0; j < m; j++)
            for (int c = 0; c < 3; c++) lanes[j][c] = in.nextInt();
        System.out.println(leastStrength(n, k, lanes));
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

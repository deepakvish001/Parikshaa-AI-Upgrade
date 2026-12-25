import java.io.*;
import java.util.*;

public class Main {
    // weight w[i], load limit c[i], height h[i]. Return the greatest tower height.
    static int tallestStack(int n, int[] w, int[] c, int[] h) {
        Integer[] order = new Integer[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            order[i] = i;
            total += h[i];
        }
        Arrays.sort(order, (x, y) -> Long.compare((long) w[x] + c[x], (long) w[y] + c[y]));
        long big = Long.MAX_VALUE / 4;
        long[] light = new long[total + 1];
        Arrays.fill(light, big);
        light[0] = 0;
        int reach = 0;
        for (int i : order) {
            for (int height = reach; height >= 0; height--) {
                long v = light[height];
                if (v <= c[i]) light[height + h[i]] = Math.min(light[height + h[i]], v + w[i]);
            }
            reach += h[i];  // viz: platform
        }
        while (light[total] == big) total--;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n], c = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            c[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        System.out.println(tallestStack(n, w, c, h));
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

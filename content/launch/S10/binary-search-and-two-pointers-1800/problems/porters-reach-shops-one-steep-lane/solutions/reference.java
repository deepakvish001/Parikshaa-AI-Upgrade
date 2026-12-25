import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] root, int x) {
        while (root[x] != x) x = root[x] = root[root[x]];
        return x;
    }

    static long delivered(int n, int x, int[] a, int[] b, int[][] lanes, int[] root, long[] porters, long[] wanted) {
        for (int i = 0; i < n; i++) { root[i] = i; porters[i] = 0; wanted[i] = 0; }
        for (int[] l : lanes)
            if (l[2] <= x) root[findRoot(root, l[0] - 1)] = findRoot(root, l[1] - 1);
        for (int i = 0; i < n; i++) {
            porters[findRoot(root, i)] += a[i];
            wanted[findRoot(root, i)] += b[i];
        }
        long total = 0, gain = 0;
        for (int i = 0; i < n; i++) total += Math.min(porters[i], wanted[i]);
        for (int[] l : lanes) {
            int g = findRoot(root, l[0] - 1), h = findRoot(root, l[1] - 1);
            if (g == h) continue;
            long more = Math.min(porters[g] + porters[h], wanted[g] + wanted[h]) - Math.min(porters[g], wanted[g]) - Math.min(porters[h], wanted[h]);
            gain = Math.max(gain, more);
        }
        return total + gain;  // viz: count
    }

    static int leastStamina(int n, int p, int[] a, int[] b, int[][] lanes) {
        int[] values = new int[lanes.length + 1];
        for (int i = 0; i < lanes.length; i++) values[i + 1] = lanes[i][2];
        Arrays.sort(values);
        int[] root = new int[n];
        long[] porters = new long[n], wanted = new long[n];
        int low = 0, high = values.length;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (delivered(n, values[mid], a, b, lanes, root, porters, wanted) >= p) high = mid;
            else low = mid + 1;
        }
        return low < values.length ? values[low] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), p = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[][] lanes = new int[m][3];
        for (int[] l : lanes)
            for (int k = 0; k < 3; k++) l[k] = in.nextInt();
        System.out.println(leastStamina(n, p, a, b, lanes));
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

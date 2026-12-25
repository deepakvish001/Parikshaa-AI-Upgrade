import java.io.*;
import java.util.*;

public class Main {
    static long countRuns(int C, int K, int[] w) {
        int n = w.length;
        long[] packed = new long[n];
        for (int i = 0; i < n; i++) {
            boolean light = 2L * w[i] <= C;
            long value = light ? w[i] : C - w[i];
            packed[i] = (value << 18) | ((light ? 0L : 1L) << 17) | i;
        }
        Arrays.sort(packed);
        int[] place = new int[n];
        for (int i = 0; i < n; i++) place[(int) (packed[i] & ((1 << 17) - 1))] = i;
        int size = 1;
        while (size < n) size *= 2;
        int[] opened = new int[2 * size], closed = new int[2 * size], matched = new int[2 * size];
        long total = 0;
        int left = 0;
        for (int right = 0; right < n; right++) {
            put(place[right], 2L * w[right] <= C, 1, size, opened, closed, matched);
            while (matched[1] + closed[1] + (opened[1] + 1) / 2 > K) {
                put(place[left], 2L * w[left] <= C, 0, size, opened, closed, matched);
                left++;
            }
            total += right - left + 1;  // viz: count
        }
        return total;
    }

    static void put(int spot, boolean light, int present, int size, int[] opened, int[] closed, int[] matched) {
        int node = size + spot;
        opened[node] = light ? present : 0;
        closed[node] = light ? 0 : present;
        for (node >>= 1; node > 0; node >>= 1) {
            int a = 2 * node, b = a + 1;
            int m = Math.min(opened[a], closed[b]);
            opened[node] = opened[a] - m + opened[b];
            closed[node] = closed[a] + closed[b] - m;
            matched[node] = matched[a] + matched[b] + m;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), C = in.nextInt(), K = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(countRuns(C, K, w));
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

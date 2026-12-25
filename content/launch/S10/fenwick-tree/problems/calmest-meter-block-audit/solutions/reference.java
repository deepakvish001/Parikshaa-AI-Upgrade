import java.io.*;
import java.util.*;

public class Main {
    static void add(int[] tree, int at, int value) {
        for (; at < tree.length; at += at & -at) tree[at] += value;
    }

    static int upto(int[] tree, int at) {
        int s = 0;
        for (; at > 0; at -= at & -at) s += tree[at];
        return s;
    }

    // readings[0] belongs to house 1. Return {first house, out-of-order pairs}.
    static long[] calmestBlock(int n, int k, int[] readings) {
        int[] values = readings.clone();
        Arrays.sort(values);
        int size = 0;
        for (int i = 0; i < n; i++) if (size == 0 || values[i] != values[size - 1]) values[size++] = values[i];
        int[] rank = new int[n], tree = new int[size + 1];
        for (int i = 0; i < n; i++) rank[i] = Arrays.binarySearch(values, 0, size, readings[i]) + 1;
        long pairs = 0, best = -1;
        int start = 1;
        for (int i = 0; i < n; i++) {
            int inside = Math.min(i, k - 1);
            if (i >= k) {
                int old = rank[i - k];
                add(tree, old, -1);
                pairs -= upto(tree, old - 1);
            }
            pairs += inside - upto(tree, rank[i]);
            add(tree, rank[i], 1);  // viz: slide
            if (i >= k - 1 && (best < 0 || pairs < best)) {
                best = pairs;
                start = i - k + 2;
            }
        }
        return new long[] {start, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] readings = new int[n];
        for (int i = 0; i < n; i++) readings[i] = in.nextInt();
        long[] answer = calmestBlock(n, k, readings);
        System.out.println(answer[0] + " " + answer[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    static TreeMap<Integer, Integer> vals = new TreeMap<>();
    static TreeMap<Integer, Integer> gaps = new TreeMap<>();

    static void change(TreeMap<Integer, Integer> map, int key, int step) {
        if (map.merge(key, step, Integer::sum) == 0) map.remove(key);
    }

    // Return {smallest difference, how many} for every group of k readings.
    static int[][] closestReadings(int[] a, int k) {
        int[][] answers = new int[a.length - k + 1][];
        for (int right = 0; right < a.length; right++) {
            int x = a[right];
            Integer p = vals.floorKey(x), s = vals.higherKey(x);  // viz: add
            if (p != null && s != null) change(gaps, s - p, -1);
            if (p != null) change(gaps, x - p, 1);
            if (s != null) change(gaps, s - x, 1);
            change(vals, x, 1);
            if (right >= k) {
                int old = a[right - k];
                change(vals, old, -1);
                Integer l = vals.floorKey(old), r = vals.higherKey(old);
                if (l != null) change(gaps, old - l, -1);
                if (r != null) change(gaps, r - old, -1);
                if (l != null && r != null) change(gaps, r - l, 1);
            }
            if (right >= k - 1)
                answers[right - k + 1] = new int[] {gaps.firstKey(), gaps.firstEntry().getValue()};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : closestReadings(a, k)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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

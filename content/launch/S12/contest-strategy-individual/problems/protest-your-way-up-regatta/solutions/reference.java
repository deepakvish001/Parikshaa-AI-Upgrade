import java.io.*;
import java.util.*;

public class Main {
    static int atMost(long[] a, long x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int fewestProtests(long score, long gain, int place, int[] marks, int[] drops) {
        int n = marks.length;
        long[] top = new long[n], low = new long[n];
        for (int i = 0; i < n; i++) {
            top[i] = marks[i];
            low[i] = marks[i] - drops[i];
        }
        Arrays.sort(top);
        Arrays.sort(low);
        for (int k = 0; k <= n; k++) {
            long mine = score + k * gain;
            int level = atMost(top, mine);
            int fixable = atMost(low, mine) - level;
            if (n - level - Math.min(fixable, k) <= place - 1) return k;  // viz: try
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long score = in.nextLong(), gain = in.nextLong();
        int place = in.nextInt();
        int[] marks = new int[n], drops = new int[n];
        for (int i = 0; i < n; i++) {
            marks[i] = in.nextInt();
            drops[i] = in.nextInt();
        }
        System.out.println(fewestProtests(score, gain, place, marks, drops));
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

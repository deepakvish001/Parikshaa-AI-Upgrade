import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest finish time, or -1.
    static long finishTime(int[] t, int k, int m) {
        if ((long) k * m < t.length) return -1;
        long low = 0, high = 0;
        for (int x : t) {
            low = Math.max(low, x);
            high += x;
        }
        while (low < high) {
            long mid = (low + high) / 2;
            long load = 0;
            int used = 1, people = 0;
            for (int x : t) {
                if (load + x > mid || people == m) {
                    used++;
                    load = 0;
                    people = 0;
                }
                load += x;
                people++;
            }
            if (used <= k) high = mid;  // viz: try
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(finishTime(t, k, m));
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

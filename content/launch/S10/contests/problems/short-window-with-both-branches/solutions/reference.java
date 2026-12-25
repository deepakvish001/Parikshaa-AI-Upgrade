import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest length, or -1.
    static int shortestSpan(int[] mainTimes, int[] feature, int x, int y) {
        long[] events = new long[mainTimes.length + feature.length];
        int size = 0;
        for (int t : mainTimes) events[size++] = 2L * t;
        for (int t : feature) events[size++] = 2L * t + 1;
        Arrays.sort(events);
        int[] have = new int[2];
        int left = 0, best = -1;
        for (int right = 0; right < size; right++) {
            have[(int) (events[right] % 2)]++;  // viz: add
            while (have[0] >= x && have[1] >= y) {
                int span = (int) (events[right] / 2 - events[left] / 2);
                if (best < 0 || span < best) best = span;
                have[(int) (events[left] % 2)]--;
                left++;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), x = in.nextInt(), y = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        System.out.println(shortestSpan(a, b, x, y));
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

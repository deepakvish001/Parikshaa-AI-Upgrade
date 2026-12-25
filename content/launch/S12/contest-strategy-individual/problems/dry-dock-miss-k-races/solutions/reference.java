import java.io.*;
import java.util.*;

public class Main {
    static long[] bestFinal(long start, long low, long high, int k, int[] delta) {
        int n = delta.length;
        long far = 1000000000000000000L;
        long[] shift = new long[n + 1], a = new long[n + 1], b = new long[n + 1];
        a[n] = -far;
        b[n] = far;
        for (int i = n - 1; i >= 0; i--) {
            shift[i] = delta[i] + shift[i + 1];
            a[i] = Math.min(b[i + 1], Math.max(a[i + 1], low + shift[i + 1]));
            b[i] = Math.min(b[i + 1], Math.max(a[i + 1], high + shift[i + 1]));
        }
        long best = -1, at = 0, rating = start;
        for (int first = 0; first + k <= n; first++) {
            int j = first + k;
            long total = Math.min(b[j], Math.max(a[j], rating + shift[j]));  // viz: join
            if (total > best) {
                best = total;
                at = first + 1;
            }
            rating = Math.min(high, Math.max(low, rating + delta[first]));
        }
        return new long[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long start = in.nextLong(), low = in.nextLong(), high = in.nextLong();
        int[] delta = new int[n];
        for (int i = 0; i < n; i++) delta[i] = in.nextInt();
        long[] answer = bestFinal(start, low, high, k, delta);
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

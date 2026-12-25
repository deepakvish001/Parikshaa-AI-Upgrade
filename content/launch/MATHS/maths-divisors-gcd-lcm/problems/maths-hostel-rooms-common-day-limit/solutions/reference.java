import java.io.*;
import java.util.*;

public class Main {
    static long common(long x, long y) {
        while (y != 0) { long t = x % y; x = y; y = t; }
        return x;
    }

    static int longestBlock(int[] p, long limit) {
        long[] values = new long[64], fresh = new long[64];
        int[] starts = new int[64], freshStarts = new int[64];
        int size = 0, best = 0;
        for (int r = 0; r < p.length; r++) {
            long x = p[r];
            int count = 0;
            if (x <= limit) {
                fresh[0] = x;
                freshStarts[0] = r;
                count = 1;
            }
            for (int i = 0; i < size; i++) {
                long value = values[i];
                long factor = x / common(value, x);
                if (value > limit / factor) continue;
                value *= factor;
                if (count > 0 && fresh[count - 1] == value) freshStarts[count - 1] = starts[i];
                else {
                    fresh[count] = value;
                    freshStarts[count] = starts[i];
                    count++;
                }
            }
            long[] a = values; values = fresh; fresh = a;
            int[] b = starts; starts = freshStarts; freshStarts = b;
            size = count;
            if (size > 0) best = Math.max(best, r - starts[size - 1] + 1); // viz: room
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(longestBlock(p, limit));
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

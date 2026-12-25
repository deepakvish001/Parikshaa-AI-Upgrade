import java.io.*;
import java.util.*;

public class Main {
    static long wholeRoot(long v) {
        long r = (long) Math.sqrt((double) v);
        while (r * r > v) r--;
        while ((r + 1) * (r + 1) <= v) r++;
        return r;
    }

    static long floorSide(long n, long k) {
        int top = 9 * Long.toString(wholeRoot(n)).length();
        for (int s = top; s >= 1; s--) {
            long rest = n - k * s;
            long x = rest > 0 ? wholeRoot(rest) : 0;  // viz: guess
            if (x > 0 && x * x == rest) {
                int digits = 0;
                for (long v = x; v > 0; v /= 10) digits += (int) (v % 10);
                if (digits == s) return x;
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            out.append(floorSide(n, k)).append('\n');
        }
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

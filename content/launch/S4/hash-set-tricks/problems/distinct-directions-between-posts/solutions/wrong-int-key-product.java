import java.io.*;
import java.util.*;

public class Main {
    // Bug: builds the key as dx * 1000000007 + dy with int dx and dy. Java multiplies 2 ints as an
    // int, so the product wraps around before it is widened to long, and different directions end
    // up with the same key.
    static int gcdAbs(int a, int b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        HashSet<Long> seen = new HashSet<>();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int dx = x[j] - x[i], dy = y[j] - y[i];   // fits: at most 2 * 10^9 in size
                int g = gcdAbs(dx, dy);
                if (g == 0) continue;
                dx /= g;
                dy /= g;
                if (dx < 0 || (dx == 0 && dy < 0)) {
                    dx = -dx;
                    dy = -dy;
                }
                long key = dx * 1000000007 + dy;   // int * int: wraps before it becomes a long
                seen.add(key);
            }
        }
        System.out.println(seen.size());
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}

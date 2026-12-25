import java.io.*;
import java.util.*;

public class Main {
    // Return the first minute with |x| + |y| >= d, or -1.
    static long firstFarMinute(long d, String s) {
        int n = s.length();
        long x = 0, y = 0;
        long[][] path = new long[n][2];
        for (int j = 0; j < n; j++) {
            char c = s.charAt(j);
            if (c == 'E') x++;
            else if (c == 'W') x--;
            else if (c == 'N') y++;
            else y--;
            if (Math.abs(x) + Math.abs(y) >= d) return j + 1;
            path[j][0] = x;
            path[j][1] = y;
        }
        if (x == 0 && y == 0) return -1;
        long day = 2 * d + 1, best = -1;
        for (int j = 1; j <= n; j++) {
            long px = path[j - 1][0], py = path[j - 1][1];
            long far = Math.abs(px + (day - 1) * x) + Math.abs(py + (day - 1) * y);  // viz: try
            if (far >= d) {
                long low = 1, high = day - 1;
                while (low < high) {
                    long mid = (low + high) / 2;
                    if (Math.abs(px + mid * x) + Math.abs(py + mid * y) >= d) high = mid;
                    else low = mid + 1;
                }
                day = low;
                best = low * n + j;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long d = in.nextLong();
        System.out.println(firstFarMinute(d, in.next()));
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

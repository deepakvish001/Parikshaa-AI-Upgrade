import java.io.*;
import java.util.*;

public class Main {
    // points[i] = {x, y}, the corners in order. Return the number of lamps.
    static long evenLamps(long[][] points) {
        long total = 0;
        int n = points.length;
        for (int i = 0; i < n; i++) {
            long x = points[i][0], y = points[i][1];
            long dx = points[(i + 1) % n][0] - x;
            long dy = points[(i + 1) % n][1] - y;
            long g = Math.abs(dx), rest = Math.abs(dy);
            while (rest != 0) {
                long r = g % rest;
                g = rest; rest = r;
            }
            boolean evenStart = (x + y) % 2 == 0;
            long add;
            if ((dx / g + dy / g) % 2 == 0) {
                add = evenStart ? g : 0;
            } else {
                add = evenStart ? (g + 1) / 2 : g / 2;
            }
            total += add;  // viz: side
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] points = new long[n][2];
        for (int i = 0; i < n; i++) {
            points[i][0] = in.nextLong();
            points[i][1] = in.nextLong();
        }
        System.out.println(evenLamps(points));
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

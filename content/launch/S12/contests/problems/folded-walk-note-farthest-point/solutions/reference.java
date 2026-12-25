import java.io.*;
import java.util.*;

public class Main {
    // note is the folded route. Return {largest distance, end x, end y}.
    static long[] farthest(String note) {
        int[] sx = {1, 1, -1, -1}, sy = {1, -1, 1, -1};
        int n = note.length(), depth = 0;
        long[][] saved = new long[n][];
        long x = 0, y = 0, count = 0;
        long[] peak = new long[4];
        for (int p = 0; p < n; p++) {
            char ch = note.charAt(p);
            if (ch >= '0' && ch <= '9') {
                count = count * 10 + (ch - '0');
                continue;
            }
            long times = count > 0 ? count : 1;
            count = 0;
            if (ch == '(') {
                saved[depth++] = new long[] {x, y, times, peak[0], peak[1], peak[2], peak[3]};
                x = y = 0;
                peak = new long[4];
                continue;
            }
            long dx, dy;
            long[] inner = new long[4];
            if (ch == ')') {
                dx = x;
                dy = y;
                inner = peak;
                long[] f = saved[--depth];
                x = f[0];
                y = f[1];
                times = f[2];
                peak = new long[] {f[3], f[4], f[5], f[6]};
            } else {
                dx = ch == 'E' ? 1 : ch == 'W' ? -1 : 0;
                dy = ch == 'N' ? 1 : ch == 'S' ? -1 : 0;
                for (int i = 0; i < 4; i++) inner[i] = Math.max(0, sx[i] * dx + sy[i] * dy);
            }
            for (int i = 0; i < 4; i++) {
                long last = Math.max(0, (times - 1) * (sx[i] * dx + sy[i] * dy));
                peak[i] = Math.max(peak[i], sx[i] * x + sy[i] * y + inner[i] + last);
            }
            x += times * dx; y += times * dy;  // viz: block
        }
        return new long[] {Math.max(Math.max(peak[0], peak[1]), Math.max(peak[2], peak[3])), x, y};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] answer = farthest(in.next());
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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

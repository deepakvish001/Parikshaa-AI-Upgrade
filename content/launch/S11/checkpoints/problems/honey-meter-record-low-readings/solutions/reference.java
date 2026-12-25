import java.io.*;
import java.util.*;

public class Main {
    static long[] recordLows(long N, long m, long a, long b) {
        long reading = b, day = 0, total = 1;
        long down = (m - a) % m, downDays = 1;
        long up = m, upDays = 0;
        while (reading != 0 && down != 0) {
            if (down <= reading) {
                long times = Math.min(reading / down, (N - 1 - day) / downDays);
                if (times == 0) break;
                day += times * downDays;
                reading -= times * down;
                total += times;  // viz: jump
            } else if (down > up) {
                long times = Math.min((down - reading + up - 1) / up, (down - 1) / up);
                down -= times * up;
                downDays += times * upDays;
            } else {
                long times = (up - 1) / down;
                if (times == 0) break;
                up -= times * down;
                upDays += times * downDays;
            }
        }
        return new long[] {total, day};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (T-- > 0) {
            long N = in.nextLong(), m = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            long[] answer = recordLows(N, m, a, b);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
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

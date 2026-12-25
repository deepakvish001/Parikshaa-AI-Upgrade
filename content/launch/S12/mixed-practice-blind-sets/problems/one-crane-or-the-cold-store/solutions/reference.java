import java.io.*;
import java.util.*;

public class Main {
    // boats[i] = {t, d, p}. Return the smallest total.
    static long leastLoss(long[][] boats) {
        Arrays.sort(boats, (a, b) -> Long.compare(a[0] * b[1], b[0] * a[1]));
        long big = 1000000000000000000L;
        int total = 0;
        for (long[] boat : boats) total += (int) boat[0];
        long[] best = new long[total + 1];
        Arrays.fill(best, big);
        best[0] = 0;
        int reach = 0;
        for (long[] boat : boats) {
            int t = (int) boat[0];
            reach += t;
            for (int used = reach; used >= 0; used--) {
                long away = best[used] + boat[2];
                long keep = used >= t ? best[used - t] + boat[1] * used : big;
                best[used] = Math.min(away, keep);
            }
            // viz: boat
        }
        long answer = big;
        for (long value : best) answer = Math.min(answer, value);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] boats = new long[n][3];
        for (long[] boat : boats)
            for (int j = 0; j < 3; j++) boat[j] = in.nextLong();
        System.out.println(leastLoss(boats));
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

import java.io.*;
import java.util.*;

public class Main {
    // Return the total of three different players that is closest to target.
    static long closestTotal(int[] score, long target) {
        int[] s = score.clone();
        Arrays.sort(s);
        int n = s.length;
        long best = (long) s[0] + s[1] + s[2];
        for (int i = 0; i < n - 2; i++) {
            int lo = i + 1, hi = n - 1;
            while (lo < hi) {
                long total = (long) s[i] + s[lo] + s[hi];  // viz: try
                long d = Math.abs(total - target), far = Math.abs(best - target);
                if (d < far || (d == far && total < best)) best = total;
                if (total < target) lo++;
                else hi--;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long target = in.nextLong();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        System.out.println(closestTotal(score, target));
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

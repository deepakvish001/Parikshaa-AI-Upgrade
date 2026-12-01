import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long power = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        int lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
        int score = 0, best = 0;
        while (lo <= hi) {
            if (power >= a[lo]) {
                // play the cheapest card face up: pay its value, gain 1 point
                power -= a[lo];
                lo++;
                score++;
                best = Math.max(best, score);   // viz: buy
            } else if (score > 0 && lo < hi) {
                // stuck: give up 1 point for the dearest card's value
                power += a[hi];
                hi--;
                score--;   // viz: sell
            } else {
                break;
            }
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

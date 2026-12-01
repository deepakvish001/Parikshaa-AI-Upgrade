import java.io.*;
import java.util.*;

// Runs the right moves but prints the points at the end of the loop, not the best points reached.
// With energy 150 and cards 100 200 it plays 100 (1 point), then turns 200 face down to get unstuck
// and ends with 0 points, but stopping at 1 point was allowed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long power = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        int lo = 0, hi = n - 1, score = 0;
        while (lo <= hi) {
            if (power >= a[lo]) {
                power -= a[lo++];
                score++;
            } else if (score > 0) {
                power += a[hi--];
                score--;
            } else {
                break;
            }
        }
        System.out.println(score);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

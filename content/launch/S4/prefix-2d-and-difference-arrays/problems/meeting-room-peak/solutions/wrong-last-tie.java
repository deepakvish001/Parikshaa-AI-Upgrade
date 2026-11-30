import java.io.*;
import java.util.*;

// Mistake: replaces the best on ">=" instead of ">". On a tie the later minute wins, so it prints
// the last minute of the last peak instead of the first minute the peak happens.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[1000001];
        int T = 0;
        for (int j = 0; j < n; j++) {
            int s = in.nextInt(), e = in.nextInt();
            d[s] += 1;
            d[e] -= 1;
            T = Math.max(T, e);
        }
        int cur = 0, best = 0, at = 0;
        for (int t = 0; t < T; t++) {
            cur += d[t];
            if (cur >= best) {
                best = cur;
                at = t;
            }
        }
        System.out.println(best + " " + at);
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

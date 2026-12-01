import java.io.*;
import java.util.*;

// Mistake: counts days from 0 and adds 1 only when a new day starts, so the first day is never
// counted. Every capacity looks 1 day faster than it is, and the answer comes out too small.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] w = new int[n];
        int heaviest = 0, total = 0;
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            heaviest = Math.max(heaviest, w[i]);
            total += w[i];
        }
        int lo = heaviest, hi = total, ans = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int days = 0, load = 0;
            for (int x : w) {
                if (load + x > mid) {
                    days++;
                    load = x;
                } else {
                    load += x;
                }
            }
            if (days <= d) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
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

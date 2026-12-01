import java.io.*;
import java.util.*;

public class Main {
    // Load parcels in order; when the next one does not fit, the tempo leaves and a new day starts.
    // cap >= max(w), so every parcel fits on an empty tempo.
    static int daysAt(int[] w, int cap) {
        int days = 1, load = 0;
        for (int x : w) {
            if (load + x > cap) {
                days++;
                load = x;
            } else {
                load += x;
            }
        }
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] w = new int[n];
        int heaviest = 0, total = 0;  // total <= 5 * 10^8, so an int is enough here
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            heaviest = Math.max(heaviest, w[i]);
            total += w[i];
        }
        // Decision: can a tempo of capacity cap ship all parcels, in order, in d days? If cap works, cap + 1 works.
        // lo = max(w): a smaller tempo cannot carry the heaviest parcel. hi = sum(w): 1 day carries everything.
        int lo = heaviest, hi = total;
        int ans = hi;  // viz: range
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int days = daysAt(w, mid);  // viz: mid
            if (days <= d) {
                ans = mid;
                hi = mid - 1;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        System.out.println(ans);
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

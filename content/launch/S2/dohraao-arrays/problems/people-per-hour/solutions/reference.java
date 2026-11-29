import java.io.*;
import java.util.*;

public class Main {
    static final int HOURS = 24;

    // cnt[h] = how many visitors are inside during hour h. A visitor is inside in every hour s..e, both included.
    static int[] hourCounts(int[] starts, int[] ends) {
        int[] cnt = new int[HOURS];
        for (int k = 0; k < starts.length; k++) {
            int s = starts[k];
            int e = ends[k];  // viz: visitor
            for (int h = s; h <= e; h++) {
                cnt[h]++;
            }
        }
        return cnt;
    }

    // Only a strictly bigger count replaces best, so on a tie the smallest hour stays.
    static int busiestHour(int[] cnt) {
        int best = 0;
        for (int h = 1; h < HOURS; h++) {
            if (cnt[h] > cnt[best]) {
                best = h;  // viz: better
            }
        }
        return best;
    }

    // Every one of the 24 hours is checked, also the ones before the first visitor and after the last.
    static int emptyHours(int[] cnt) {
        int empty = 0;
        for (int h = 0; h < HOURS; h++) {
            if (cnt[h] == 0) empty++;
        }
        return empty;  // viz: empty
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int k = 0; k < n; k++) {
            starts[k] = in.nextInt();
            ends[k] = in.nextInt();
        }
        int[] cnt = hourCounts(starts, ends);
        StringBuilder out = new StringBuilder();
        for (int h = 0; h < HOURS; h++) {
            if (h > 0) out.append(' ');
            out.append(cnt[h]);
        }
        out.append('\n').append(busiestHour(cnt)).append('\n').append(emptyHours(cnt)).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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

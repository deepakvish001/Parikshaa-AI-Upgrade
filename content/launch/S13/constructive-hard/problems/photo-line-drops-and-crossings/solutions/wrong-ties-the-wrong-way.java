import java.io.*;
import java.util.*;

public class Main {
    static long total(int[] low, int[] high, int t) {
        long s = 0;
        for (int j = 0; j < low.length; j++) s += Math.min(low[j] + t, high[j]);
        return s;
    }

    // counts from the right: e[j] <= j, sum k, and d places with e[j] < e[j + 1]; null if impossible
    static int[] makeCounts(int n, int d, long k) {
        int other = n - 1 - d;
        boolean up = d <= other;
        int few = Math.min(d, other), many = Math.max(d, other);
        int[] low = new int[n], high = new int[n];
        int at = 1;
        for (int group = 0; group <= few; group++) {
            int steps = many / (few + 1) + (group < many % (few + 1) ? 1 : 0);
            for (int i = 0; i <= steps && at < n; i++, at++) {
                boolean rises = i < steps ? !up : up;
                low[at] = rises ? low[at - 1] + 1 : 0;
                high[at] = rises ? at : high[at - 1];
            }
        }
        if (k < total(low, high, 0) || k > total(low, high, n)) return null;
        int good = 0, bad = n + 1;
        while (bad - good > 1) {
            int t = (good + bad) / 2;
            if (total(low, high, t) <= k) good = t;
            else bad = t;
        }
        long rest = k - total(low, high, good);
        // go through the counts from the largest value down, equal values from left to right
        int[] e = new int[n], start = new int[n + 2], order = new int[n];
        for (int j = 0; j < n; j++) {
            e[j] = Math.min(low[j] + good, high[j]);
            start[n - e[j] + 1]++;
        }
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        for (int j = n - 1; j >= 0; j--) order[start[n - e[j]]++] = j;
        for (int j : order) {
            if (rest > 0 && e[j] < high[j]) {
                e[j]++;
                rest--;
            }
        }
        return e;
    }

    // Return the ranks from left to right, or null if there is no such line.
    static int[] photoLine(int n, int d, long k) {
        int[] e = makeCounts(n, d, k);
        if (e == null) return null;
        int[] tree = new int[n + 1], line = new int[n];
        for (int i = 1; i <= n; i++) tree[i] = i & -i;
        int top = Integer.highestOneBit(n);
        for (int j = n - 1; j >= 0; j--) {
            int rank = 0, skip = e[j];
            for (int step = top; step > 0; step /= 2) {
                if (rank + step <= n && tree[rank + step] <= skip) {
                    rank += step;
                    skip -= tree[rank];
                }
            }
            rank++;
            line[n - 1 - j] = rank;  // viz: player
            for (int i = rank; i <= n; i += i & -i) tree[i]--;
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        long k = in.nextLong();
        int[] line = photoLine(n, d, k);
        if (line == null) {
            System.out.println(-1);
            return;
        }
        StringBuilder out = new StringBuilder();
        for (int x : line) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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

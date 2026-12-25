import java.io.*;
import java.util.*;

public class Main {
    // s holds '+' and '-'. Return p (1-based new places) with exactly S steps, or an empty array if none.
    static int[] carryTiles(String s, long S) {
        int n = s.length();
        char[] a = s.toCharArray();
        if (a[0] != '+' || a[n - 1] != '-' || S % 2 != 0) return new int[0];
        long half = S / 2, lowSum = 0, highSum = 0;
        int[] low = new int[n], high = new int[n], above = new int[n + 1], f = new int[n];
        int plus = 0, minus = 0;
        for (char ch : a)
            if (ch == '-') minus++;
        for (int t = 0; t < n; t++) {
            low[t] = a[t] == '+' || (t + 1 < n && a[t + 1] == '-') ? 1 : 0;
            if (a[t] == '+') plus++;
            else minus--;
            high[t] = Math.min(plus, minus);
            lowSum += low[t];
            highSum += high[t];
            if (high[t] > 0) above[high[t] - 1]++;
        }
        if (half < lowSum || half > highSum) return new int[0];
        for (int v = n - 1; v >= 0; v--) above[v] += above[v + 1];
        long total = lowSum, size = 0;
        int level = 0;
        for (int t = 0; t < n; t++)
            if (high[t] > 0 && low[t] == 0) size++;
        while (total + size <= half && (level == 0 || size > 0)) {
            total += size;
            level++;
            size = above[level];
        }
        boolean[] free = new boolean[n];
        for (int t = 0; t < n; t++) {
            f[t] = Math.max(low[t], Math.min(high[t], level));
            free[t] = high[t] > level && f[t] == level;
        }
        int[] wait = new int[n], ready = new int[n];
        int top = 0;
        for (int t = 0; t < n; t++) {
            if (!free[t]) continue;
            if (a[t] == '-' && t > 0 && free[t - 1]) wait[t]++;
            if (t + 1 < n && a[t + 1] == '+' && free[t + 1]) wait[t]++;
            if (wait[t] == 0) ready[top++] = t;
        }
        for (long extra = half - total; extra > 0; extra--) {
            int t = ready[--top];
            f[t]++;
            if (t + 1 < n && a[t + 1] == '-' && free[t + 1] && --wait[t + 1] == 0) ready[top++] = t + 1;
            if (t > 0 && a[t] == '+' && free[t - 1] && --wait[t - 1] == 0) ready[top++] = t - 1;
        }
        int[] p = new int[n], openTiles = new int[n], openPlaces = new int[n];
        int tiles = 0, places = 0, before = 0;
        for (int t = 0; t < n; t++) {
            int step = f[t] - before;  // viz: place
            if (a[t] == '+') {
                if (step == 0) p[openTiles[--tiles]] = t + 1;
                else openPlaces[places++] = t + 1;
                openTiles[tiles++] = t;
            } else {
                p[t] = openPlaces[--places];
                if (step < 0) p[openTiles[--tiles]] = t + 1;
                else openPlaces[places++] = t + 1;
            }
            before = f[t];
        }
        return p;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            long S = in.nextLong();
            int[] p = carryTiles(s, S);
            if (p.length == 0) out.append(-1);
            for (int i = 0; i < p.length; i++) out.append(i > 0 ? " " : "").append(p[i]);
            out.append('\n');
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

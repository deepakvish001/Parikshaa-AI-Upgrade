import java.io.*;
import java.util.*;

public class Main {
    static void solveDays(long[] price, long[] rent, int[] day, int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, pick = -1;
        long best = 0;
        for (int j = Math.max(mid, first); j <= last; j++) {
            long value = price[j] - rent[j - mid];
            if (pick < 0 || value > best) { best = value; pick = j; }
        }
        day[mid] = pick + 1;  // viz: mid
        solveDays(price, rent, day, lo, mid - 1, first, pick);
        solveDays(price, rent, day, mid + 1, hi, pick, last);
    }

    // price[0..n-1], fee[0..n-2]. Return the 1-based selling day of each arrival day.
    static int[] bestDays(int n, long[] price, long[] fee) {
        long[] rent = new long[n];
        for (int d = 1; d < n; d++) rent[d] = rent[d - 1] + fee[d - 1];
        int[] day = new int[n];
        solveDays(price, rent, day, 0, n - 1, 0, n - 1);
        return day;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] price = new long[n];
        long[] fee = new long[n - 1];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        for (int i = 0; i < n - 1; i++) fee[i] = in.nextLong();
        int[] day = bestDays(n, price, fee);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(day[i]).append(i + 1 < n ? " " : "\n");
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

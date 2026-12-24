import java.io.*;
import java.util.*;

public class Main {
    // clashes[i] = {x, y} with job numbers from 1. Return the fewest shifts.
    static int fewestShifts(int[] hours, int limit, int[][] clashes) {
        int n = hours.length, size = 1 << n;
        int[] bad = new int[n], total = new int[size], best = new int[size];
        boolean[] ok = new boolean[size];
        ok[0] = true;
        for (int[] c : clashes) {
            bad[c[0] - 1] |= 1 << (c[1] - 1);
            bad[c[1] - 1] |= 1 << (c[0] - 1);
        }
        for (int mask = 1; mask < size; mask++) {
            int low = Integer.numberOfTrailingZeros(mask), rest = mask & (mask - 1);
            total[mask] = total[rest] + hours[low];
            ok[mask] = ok[rest] && total[mask] <= limit && (bad[low] & rest) == 0;
        }
        for (int mask = 1; mask < size; mask++) {
            int low = mask & -mask, others = mask ^ low, least = n;
            for (int sub = others;; sub = (sub - 1) & others) {
                if (ok[sub | low]) least = Math.min(least, best[others ^ sub]);
                if (sub == 0) break;
            }
            best[mask] = least + 1;  // viz: set
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt(), m = in.nextInt();
        int[] hours = new int[n];
        for (int i = 0; i < n; i++) hours[i] = in.nextInt();
        int[][] clashes = new int[m][2];
        for (int[] c : clashes) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        System.out.println(fewestShifts(hours, limit, clashes));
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

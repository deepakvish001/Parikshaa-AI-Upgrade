import java.io.*;
import java.util.*;

public class Main {
    // a is sorted (weakest first) and pre[i] = a[0] + ... + a[i - 1].
    // Counts the ways to pick `need` more players from a[start..] so that
    // total + their skills lands in [low, high].
    static long countTeams(long[] a, long[] pre, int start, int need, long total, long low, long high) {
        int n = a.length;
        if (need == 0) {
            return (low <= total && total <= high) ? 1 : 0;  // viz: done
        }
        if (n - start < need) return 0;
        if (total + pre[n] - pre[n - need] < low) {
            return 0;  // viz: weak
        }
        long count = 0;
        for (int i = start; i <= n - need; i++) {
            if (total + pre[i + need] - pre[i] > high) {
                break;  // viz: dear
            }
            count += countTeams(a, pre, i + 1, need - 1, total + a[i], low, high);
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long low = in.nextLong();
        long high = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
        System.out.println(countTeams(a, pre, 0, k, 0, low, high));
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

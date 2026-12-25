import java.io.*;
import java.util.*;

public class Main {
    // a[i] calls close the complaint of customer i + 1. Return the closing call of each.
    static long[] closingCall(int[] a) {
        int n = a.length;
        int[] tree = new int[n + 1];
        for (int i = 1; i <= n; i++) tree[i] = i & -i;
        long[] key = new long[n];
        for (int i = 0; i < n; i++) key[i] = (long) a[i] * n + i;
        Arrays.sort(key);
        long[] done = new long[n];
        long closedSum = 0;
        int at = 0;
        while (at < n) {
            long v = key[at] / n;
            int end = at;
            while (end < n && key[end] / n == v) end++;
            int alive = n - at;
            long before = closedSum + alive * (v - 1);
            for (int t = at; t < end; t++) {
                int i = (int) (key[t] % n);
                int left = 0;  // viz: ask
                for (int x = i + 1; x > 0; x &= x - 1) left += tree[x];
                done[i] = before + (v % 2 == 1 ? left : alive - left + 1);
            }
            for (int t = at; t < end; t++)
                for (int x = (int) (key[t] % n) + 1; x <= n; x += x & -x) tree[x]--;
            closedSum += v * (end - at);
            at = end;
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : closingCall(a)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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

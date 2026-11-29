import java.io.*;
import java.util.*;

public class Main {
    static class UniqueCounts {
        int distinct;
        int once;

        UniqueCounts(int distinct, int once) {
            this.distinct = distinct;
            this.once = once;
        }
    }

    // The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    static UniqueCounts uniqueCounts(int[] a) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        for (int x : a) cnt[x]++;
        // Walk every box from 0 to top, the last box too.
        int distinct = 0, once = 0;
        for (int v = 0; v <= top; v++) {
            if (cnt[v] > 0) {
                distinct++;  // viz: seen
            }
            if (cnt[v] == 1) {
                once++;  // viz: once
            }
        }
        return new UniqueCounts(distinct, once);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        UniqueCounts r = uniqueCounts(a);
        System.out.println(r.distinct + " " + r.once);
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

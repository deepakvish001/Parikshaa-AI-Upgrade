import java.io.*;
import java.util.*;

public class Main {
    // The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    // The answer can pass 2^31 - 1 (about 5 * 10^9 pairs), so it is a long.
    static long countPairs(int[] a, int target) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];  // cnt[v] = how many cards BEFORE this one show v
        long pairs = 0;
        for (int x : a) {
            int need = target - x;
            if (need >= 0 && need <= top) {
                pairs += cnt[need];  // viz: partner
            }
            cnt[x]++;  // viz: add
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), target = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countPairs(a, target));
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

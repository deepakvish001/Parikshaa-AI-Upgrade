import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Sweet numbers go up to 10^9, so give each different sweet a small id 0..k-1 first.
        int[] vals = a.clone();
        Arrays.sort(vals);
        int k = 0;
        for (int i = 0; i < n; i++) if (i == 0 || vals[i] != vals[i - 1]) vals[k++] = vals[i];
        // k = how many different sweets the whole row sells
        int[] id = new int[n];
        for (int i = 0; i < n; i++) id[i] = Arrays.binarySearch(vals, 0, k, a[i]);
        int[] cnt = new int[k];   // cnt[s] = stalls of the block that sell sweet s
        int have = 0;             // sweets with cnt >= 1, like the size of a map that erases zeros
        int bestLen = n + 1, bestL = 0, l = 0;
        for (int r = 0; r < n; r++) {
            if (cnt[id[r]]++ == 0) have++;
            // While the block a[l..r] has all k sweets, record it and drop its first stall.
            while (have == k) {
                if (r - l + 1 < bestLen) {
                    bestLen = r - l + 1;
                    bestL = l;   // viz: better
                }
                if (--cnt[id[l]] == 0) {
                    have--;   // viz: lost
                }
                l++;
            }
        }
        System.out.println((bestL + 1) + " " + (bestL + bestLen));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

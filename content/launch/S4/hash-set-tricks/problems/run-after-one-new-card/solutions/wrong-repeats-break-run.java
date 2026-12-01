import java.io.*;
import java.util.*;

public class Main {
    // Bug: sorts and grows a chain only when a[i] == a[i - 1] + 1. A repeated number
    // (a[i] == a[i - 1]) starts a new chain, so repeats cut chains into pieces.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        int best = 0, prevLen = 0, cur = 1;
        long prevEnd = Long.MIN_VALUE / 2;
        long start = a[0];
        for (int i = 1; i <= n; i++) {
            if (i < n && a[i] == a[i - 1] + 1) {
                cur++;
                continue;
            }
            int cand = cur + 1;
            if (prevLen > 0 && start == prevEnd + 2) cand = prevLen + 1 + cur;
            best = Math.max(best, cand);
            prevLen = cur;
            prevEnd = a[i - 1];
            if (i < n) {
                start = a[i];
                cur = 1;
            }
        }
        System.out.println(best);
    }
}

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

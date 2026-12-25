import java.io.*;
import java.util.*;

public class Main {
    static long atMost(int[] c, long limit) {
        if (limit < 0) return 0;
        int[] cnt = new int[100001];
        long score = 0, total = 0;
        int left = 0;
        for (int right = 0; right < c.length; right++) {
            score += cnt[c[right]];
            cnt[c[right]]++;
            while (score > limit) {
                cnt[c[left]]--;
                score -= cnt[c[left]];
                left++;
            }
            total += right - left + 1;  // viz: card
        }
        return total;
    }

    // Count the blocks whose number of equal pairs is between lo and hi.
    static long countBalancedBlocks(long lo, long hi, int[] c) {
        return atMost(c, hi) - atMost(c, lo - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long lo = in.nextLong(), hi = in.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countBalancedBlocks(lo, hi, c));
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

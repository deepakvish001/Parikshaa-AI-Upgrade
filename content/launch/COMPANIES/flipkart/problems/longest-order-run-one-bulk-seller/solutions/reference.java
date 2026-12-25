import java.io.*;
import java.util.*;

public class Main {
    // Return {length, start} of the longest run with at most one heavy seller.
    static int[] longestRun(int n, int k, int[] seller) {
        int[] cnt = new int[100001];
        int heavy = 0, left = 0, best = 0, start = 0;
        for (int r = 0; r < n; r++) {
            if (++cnt[seller[r]] == k + 1) heavy++;
            while (heavy > 1) {
                if (cnt[seller[left]] == k + 1) heavy--;
                cnt[seller[left]]--;
                left++;
            }
            if (r - left + 1 > best) {  // viz: check
                best = r - left + 1;
                start = left + 1;
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] seller = new int[n];
        for (int i = 0; i < n; i++) seller[i] = in.nextInt();
        int[] ans = longestRun(n, k, seller);
        System.out.println(ans[0] + " " + ans[1]);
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

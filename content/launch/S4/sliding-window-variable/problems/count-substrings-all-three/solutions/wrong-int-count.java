import java.io.*;
import java.util.*;

public class Main {
    // Bug: the right window, but the count is int. A string of 5 * 10^5 bulbs has about
    // 1.25 * 10^11 pieces, far over 2^31 - 1, so the count wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] cnt = new int[128];
        int left = 0;
        int ans = 0;
        for (int right = 0; right < n; right++) {
            cnt[s.charAt(right)]++;
            while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
                cnt[s.charAt(left)]--;
                left++;
            }
            ans += left;
        }
        System.out.println(ans);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}

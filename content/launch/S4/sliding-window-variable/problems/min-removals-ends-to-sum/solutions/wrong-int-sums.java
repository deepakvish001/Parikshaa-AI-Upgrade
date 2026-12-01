import java.io.*;
import java.util.*;

public class Main {
    // Bug: each wagon fits in an int, so the total and the window sum are kept in int too. With
    // 8 * 10^4 wagons of up to 10^9 tonnes the total passes 2^31 - 1 and wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        int[] w = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            total += w[i];
        }
        long target = total - x;
        if (target < 0) {
            System.out.println(-1);
            return;
        }
        int keep = -1, left = 0;
        int cur = 0;
        for (int right = 0; right < n; right++) {
            cur += w[right];
            while (cur > target && left <= right) {
                cur -= w[left];
                left++;
            }
            if (cur == target) keep = Math.max(keep, right - left + 1);
        }
        System.out.println(keep >= 0 ? n - keep : -1);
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

import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(int[] posts, int[][] rocks, int k, int d) {
        int used = 0, j = 0;
        long cur = posts[0];
        for (int i = 1; i < posts.length; i++) {
            while (posts[i] - cur > d) {
                long pos = cur + d;
                while (j < rocks.length && rocks[j][1] <= pos) j++;
                if (j < rocks.length && rocks[j][0] < pos) pos = rocks[j][0];
                if (pos <= cur) return false;
                cur = pos;
                used++;  // viz: post
                if (used > k) return false;
            }
            cur = posts[i];
        }
        return true;
    }
    // posts is increasing; rocks[i] is {x, y} from left to right. Return the smallest widest gap.
    static int smallestGap(int[] posts, int[][] rocks, int k) {
        int lo = 1, hi = 1;
        for (int i = 1; i < posts.length; i++) hi = Math.max(hi, posts[i] - posts[i - 1]);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;  // viz: mid
            if (enough(posts, rocks, k, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int z = in.nextInt();
        int k = in.nextInt();
        int[] posts = new int[n];
        for (int i = 0; i < n; i++) posts[i] = in.nextInt();
        int[][] rocks = new int[z][2];
        for (int i = 0; i < z; i++) {
            rocks[i][0] = in.nextInt();
            rocks[i][1] = in.nextInt();
        }
        System.out.println(smallestGap(posts, rocks, k));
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

import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(long w, long h, long[][] posts, long s) {
        int n = posts.length, size = 2;
        long[] inside = new long[n + 2];
        inside[1] = h;
        int big = h >= s ? 1 : 0;
        int left = 0, right = 0;
        for (int k = -1; k < n; k++) {
            long a = k < 0 ? 0 : posts[k][0];
            if (k >= 0 && a > w - s) break;
            while (right < n && posts[right][0] < a + s) {
                long y = posts[right][1];
                int at = firstAtLeast(inside, 0, size, y);
                long above = inside[at], below = at == 0 ? 0 : inside[at - 1];
                big += (y - below >= s ? 1 : 0) + (above - y >= s ? 1 : 0) - (above - below >= s ? 1 : 0);
                System.arraycopy(inside, at, inside, at + 1, size - at);
                inside[at] = y;
                size++;
                right++;
            }
            while (left < right && posts[left][0] <= a) {
                long y = posts[left][1];
                int at = firstAtLeast(inside, 1, size, y);
                long below = inside[at - 1], above = inside[at + 1];
                big += (above - below >= s ? 1 : 0) - (y - below >= s ? 1 : 0) - (above - y >= s ? 1 : 0);
                System.arraycopy(inside, at + 1, inside, at, size - at - 1);
                size--;
                left++;
            }
            if (big > 0) return true;  // viz: strip
        }
        return false;
    }

    static int firstAtLeast(long[] a, int lo, int hi, long v) {
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long largestSquare(long w, long h, long[] xs, long[] ys) {
        long[][] posts = new long[xs.length][];
        for (int i = 0; i < xs.length; i++) posts[i] = new long[] {xs[i], ys[i]};
        java.util.Arrays.sort(posts, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        long low = 1, high = Math.min(w, h);
        while (low < high) {
            long mid = (low + high + 1) / 2;
            if (fits(w, h, posts, mid)) low = mid;
            else high = mid - 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long w = in.nextLong(), h = in.nextLong();
        int n = in.nextInt();
        long[] xs = new long[n], ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        System.out.println(largestSquare(w, h, xs, ys));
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

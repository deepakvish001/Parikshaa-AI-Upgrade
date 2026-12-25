import java.io.*;
import java.util.*;

public class Main {
    // Number of sorted values that are smaller than x.
    static int below(int[] a, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // The largest number of halts.
    static int mostHalts(int n, int lo, int hi, int[] h) {
        int[] heights = h.clone();
        Arrays.sort(heights);
        int size = 0;
        for (int x : heights)
            if (size == 0 || heights[size - 1] != x) heights[size++] = x;
        int[] tree = new int[2 * size];
        int answer = 0;
        for (int x : h) {
            int left = below(heights, size, (long) x - hi) + size;
            int right = below(heights, size, (long) x - lo + 1) + size;
            int before = 0;
            for (; left < right; left /= 2, right /= 2) {
                if ((left & 1) == 1) before = Math.max(before, tree[left++]);
                if ((right & 1) == 1) before = Math.max(before, tree[--right]);
            }
            int length = before + 1;  // viz: ask
            answer = Math.max(answer, length);
            for (int at = below(heights, size, x) + size; at > 0; at /= 2) tree[at] = Math.max(tree[at], length);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(mostHalts(n, lo, hi, h));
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

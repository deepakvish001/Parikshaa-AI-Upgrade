import java.io.*;
import java.util.*;

public class Main {
    static int atLeast(int[][] blocks, int lo, int hi, int need) {
        int found = 0;
        while (lo < hi) {
            int k = 31 - Integer.numberOfLeadingZeros(hi - lo);
            if (lo != 0) k = Math.min(k, Integer.numberOfTrailingZeros(lo));
            int a = lo, b = lo + (1 << k);
            while (a < b) {
                int mid = (a + b) >>> 1;
                if (blocks[k][mid] < need) a = mid + 1;
                else b = mid;
            }
            found += lo + (1 << k) - a;
            lo += 1 << k;
        }
        return found;
    }

    // Return the number of pairs l < r with h[l] + h[r] >= the largest height in h[l..r].
    static long wirePairs(int[] h) {
        int n = h.length;
        int[][] blocks = new int[17][];
        blocks[0] = h;
        for (int k = 1, width = 1; width < n; k++, width *= 2) {
            blocks[k] = blocks[k - 1].clone();
            for (int s = 0; s + width < n; s += 2 * width) Arrays.sort(blocks[k], s, Math.min(n, s + 2 * width));
        }
        int[] before = new int[n], after = new int[n], stack = new int[n];
        Arrays.fill(before, -1);
        Arrays.fill(after, n);
        int size = 0;
        for (int i = 0; i < n; i++) {
            while (size > 0 && h[stack[size - 1]] < h[i]) after[stack[--size]] = i;
            if (size > 0) before[i] = stack[size - 1];
            stack[size++] = i;
        }
        long total = 0;
        for (int m = 0; m < n; m++) {
            int a = before[m], b = after[m];
            int left = m - a - 1, right = b - m - 1;
            total += left + right;
            if (left <= right) {
                for (int l = a + 1; l < m; l++) total += atLeast(blocks, m + 1, b, h[m] - h[l]);
            } else {
                for (int r = m + 1; r < b; r++) total += atLeast(blocks, a + 1, m, h[m] - h[r]);
            }  // viz: peak
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(wirePairs(h));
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

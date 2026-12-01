import java.io.*;
import java.util.*;

public class Main {
    // Sorts s[lo..hi) ascending and returns the number of pairs i < j in [lo, hi) with s[i] < s[j].
    // The count can pass 2^31 (up to about 2.4 * 10^9), so it is a long. Depth is about log2(n).
    static long countPairs(int[] s, int[] tmp, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        int mid = (lo + hi) / 2;
        long total = countPairs(s, tmp, lo, mid) + countPairs(s, tmp, mid, hi);
        int i = lo, j = mid, k = lo;
        while (i < mid && j < hi) {
            if (s[i] < s[j]) {
                tmp[k++] = s[i++];
            } else {
                // s[j] <= s[i]: the left scores already placed, s[lo..i-1], are all below s[j].
                total += i - lo;  // viz: count
                tmp[k++] = s[j++];
            }
        }
        while (i < mid) tmp[k++] = s[i++];
        while (j < hi) {
            // Every left score was placed, so every one of them is below s[j].
            total += mid - lo;  // viz: rest
            tmp[k++] = s[j++];
        }
        System.arraycopy(tmp, lo, s, lo, hi - lo);
        return total;
    }

    static long higherPairs(int[][] marks) {
        // Sort by maths; equal maths go science HIGH to LOW, so they are never counted.
        Arrays.sort(marks, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
        int n = marks.length;
        int[] s = new int[n], tmp = new int[n];
        for (int i = 0; i < n; i++) s[i] = marks[i][1];
        return countPairs(s, tmp, 0, n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] marks = new int[n][2];
        for (int i = 0; i < n; i++) {
            marks[i][0] = in.nextInt();
            marks[i][1] = in.nextInt();
        }
        System.out.println(higherPairs(marks));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

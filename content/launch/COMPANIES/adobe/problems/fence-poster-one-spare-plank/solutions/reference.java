import java.io.*;
import java.util.*;

public class Main {
    // first[i], second[i]: the first and second index after i with a strictly shorter plank, or n.
    static void shorter(long[] h, int[] first, int[] second) {
        int n = h.length;
        Arrays.fill(first, n);
        Arrays.fill(second, n);
        int[] one = new int[n], two = new int[n], moved = new int[n];
        int a = 0, b = 0;
        for (int i = 0; i < n; i++) {
            while (b > 0 && h[two[b - 1]] > h[i]) second[two[--b]] = i;
            int m = 0;
            while (a > 0 && h[one[a - 1]] > h[i]) {
                int j = one[--a];
                first[j] = i;
                moved[m++] = j;
            }
            while (m > 0) two[b++] = moved[--m];
            one[a++] = i;
        }
    }

    // height[i] is the height of plank i. Return the largest area.
    static long biggestPoster(long[] height, long spare) {
        int n = height.length;
        long[] back = new long[n];
        for (int i = 0; i < n; i++) back[i] = height[n - 1 - i];
        int[] right1 = new int[n], right2 = new int[n], back1 = new int[n], back2 = new int[n];
        shorter(height, right1, right2);
        shorter(back, back1, back2);
        long best = 0;
        int last = -1, before = -1;
        for (int i = 0; i < n; i++) {
            if (height[i] < spare) {
                before = last;
                last = i;
            }
            best = Math.max(best, spare * (i - before));
        }
        for (int i = 0; i < n; i++) {
            int left1 = Math.max(n - 1 - back1[n - 1 - i], -1), left2 = Math.max(n - 1 - back2[n - 1 - i], -1);
            int width = right1[i] - left1 - 1;
            if (height[i] <= spare) width = Math.max(right2[i] - left1 - 1, right1[i] - left2 - 1);
            best = Math.max(best, height[i] * width);  // viz: plank
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long spare = in.nextLong();
        long[] height = new long[n];
        for (int i = 0; i < n; i++) height[i] = in.nextLong();
        System.out.println(biggestPoster(height, spare));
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

import java.io.*;
import java.util.*;

public class Main {
    // Return {the number of days in the longest possible run, its first day}.
    static int[] longestRun(int[] c, int m, long budget) {
        int n = c.length;
        long[] before = new long[n + 1];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + c[i];
        int[] starts = new int[n];
        long[] sums = new long[n];
        int head = 0, tail = 0, left = 0, best = 0, first = 0;
        for (int right = 0; right < n; right++) {
            int start = right - m + 1;
            if (start >= 0) {
                long saved = before[right + 1] - before[start];
                while (tail > head && sums[tail - 1] <= saved) tail--;
                sums[tail] = saved; starts[tail++] = start;  // viz: block
            }
            while (tail > head && starts[head] < left) head++;
            while (right - left + 1 > m && before[right + 1] - before[left] - sums[head] > budget) {
                left++;  // viz: shrink
                while (starts[head] < left) head++;
            }
            if (right - left + 1 > best) {
                best = right - left + 1; first = left + 1;  // viz: best
            }
        }
        return new int[] {best, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long budget = in.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[] answer = longestRun(c, m, budget);
        System.out.println(answer[0] + " " + answer[1]);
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

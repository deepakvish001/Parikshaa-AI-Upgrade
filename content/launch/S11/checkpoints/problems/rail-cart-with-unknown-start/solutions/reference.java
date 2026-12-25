import java.io.*;
import java.util.*;

public class Main {
    // d is the list of commands. Return the number of settled blocks.
    static long countSettled(int n, long W, long[] d) {
        long[] walk = new long[n + 1];
        for (int i = 0; i < n; i++) walk[i + 1] = walk[i] + d[i];
        int[] high = new int[n + 1];
        int[] low = new int[n + 1];
        int highHead = 0, highTail = 1, lowHead = 0, lowTail = 1, left = 0;
        long answer = 0;
        for (int r = 1; r <= n; r++) {
            long x = walk[r];
            while (highTail > highHead && walk[high[highTail - 1]] <= x) highTail--;
            high[highTail++] = r;
            while (lowTail > lowHead && walk[low[lowTail - 1]] >= x) lowTail--;
            low[lowTail++] = r;
            while (walk[high[highHead]] - walk[low[lowHead]] >= W) {
                left++;  // viz: shrink
                if (high[highHead] < left) highHead++;
                if (low[lowHead] < left) lowHead++;
            }
            answer += left;  // viz: add
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long W = in.nextLong();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        System.out.println(countSettled(n, W, d));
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

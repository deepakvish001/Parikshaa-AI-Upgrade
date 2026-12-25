import java.io.*;
import java.util.*;

public class Main {
    static boolean pays(int n, int[][] flights, int fee) {
        long[] low = new long[n + 1];
        for (int round = 0; round < n; round++) {
            boolean changed = false;
            for (int[] f : flights) {
                if (low[f[0]] + f[2] + fee < low[f[1]]) {
                    low[f[1]] = low[f[0]] + f[2] + fee;
                    changed = true;
                }
            }
            if (!changed) return false;
        }
        return true;
    }

    static int smallestFee(int n, int[][] flights) {
        int left = 0, right = 0;
        for (int[] f : flights) right = Math.max(right, -f[2]);
        while (left < right) {
            int mid = (left + right) / 2;  // viz: guess
            if (pays(n, flights, mid)) {
                left = mid + 1;  // viz: small
            } else {
                right = mid;  // viz: enough
            }
        }
        return left;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] flights = new int[m][3];
        for (int[] f : flights) for (int j = 0; j < 3; j++) f[j] = in.nextInt();
        System.out.println(smallestFee(n, flights));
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

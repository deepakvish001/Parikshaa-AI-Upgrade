import java.io.*;
import java.util.*;

public class Main {
    static long[] remainders(int[] power, int from, int to, long m) {
        long[] sums = new long[1 << (to - from)];
        int size = 1;
        for (int i = from; i < to; i++) {
            for (int j = 0; j < size; j++) sums[size + j] = (sums[j] + power[i]) % m;  // viz: rod
            size *= 2;
        }
        return sums;
    }

    // Return the largest value of (sum of a chosen set) modulo m.
    static long bestReading(int[] power, long m) {
        int n = power.length;
        long[] first = remainders(power, 0, n / 2, m);
        long[] second = remainders(power, n / 2, n, m);
        Arrays.sort(second);
        long best = 0;
        for (long a : first) {
            int low = 0, high = second.length;
            while (low < high) {
                int mid = (low + high) / 2;
                if (second[mid] < m - a) low = mid + 1;
                else high = mid;
            }
            best = Math.max(best, a + second[low - 1]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        int[] power = new int[n];
        for (int i = 0; i < n; i++) power[i] = in.nextInt();
        System.out.println(bestReading(power, m));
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

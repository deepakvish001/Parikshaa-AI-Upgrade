import java.io.*;
import java.util.*;

public class Main {
    static int[] one, two;
    static long[] memo;

    static long ways(int a, int b, int size) {
        if (size == 0) return 1;
        int key = (a * 61 + b) * 61 + size;
        if (memo[key] >= 0) return memo[key];
        long total = 0;
        for (int k = 0; k < size; k++) {
            if (two[b + k] != one[a]) continue;
            total = (total + ways(a + 1, b, k) * ways(a + 1 + k, b + k + 1, size - 1 - k)) % 1000000007;
        }
        memo[key] = total;  // viz: save
        return total;
    }
    // Return the number of charts modulo 1000000007.
    static long countCharts(int[] first, int[] second) {
        one = first;
        two = second;
        memo = new long[61 * 61 * 61];
        Arrays.fill(memo, -1);
        return ways(0, 0, first.length);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] first = new int[n];
        int[] second = new int[n];
        for (int i = 0; i < n; i++) first[i] = in.nextInt();
        for (int i = 0; i < n; i++) second[i] = in.nextInt();
        System.out.println(countCharts(first, second));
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

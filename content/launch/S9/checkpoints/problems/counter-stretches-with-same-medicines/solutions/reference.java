import java.io.*;
import java.util.*;

public class Main {
    static long weight(int code) {
        long z = code * 0x9E3779B97F4A7C15L + 0x632BE59BD9B4E019L;
        z = (z ^ (z >>> 30)) * 0xBF58476D1CE4E5B9L;
        z = (z ^ (z >>> 27)) * 0x94D049BB133111EBL;
        return z ^ (z >>> 31);
    }

    // Return the number of stretches where both lists hold the same codes the same number of times.
    static long matchingStretches(int n, int[] ordered, int[] given) {
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + weight(given[i]) - weight(ordered[i]);  // viz: entry
        }
        Arrays.sort(prefix);
        long total = 0, same = 0;
        for (int i = 1; i <= n; i++) {
            same = prefix[i] == prefix[i - 1] ? same + 1 : 0;
            total += same;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] ordered = new int[n], given = new int[n];
        for (int i = 0; i < n; i++) ordered[i] = in.nextInt();
        for (int i = 0; i < n; i++) given[i] = in.nextInt();
        System.out.println(matchingStretches(n, ordered, given));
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

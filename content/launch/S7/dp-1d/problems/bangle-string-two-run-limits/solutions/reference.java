import java.io.*;
import java.util.*;

public class Main {
    static long countSets(int n, int a, int b) {
        long mod = 1000000007L;
        long[] redSum = new long[n + 2];
        long[] greenSum = new long[n + 2];
        redSum[1] = greenSum[1] = 1;
        long red = 1, green = 1;
        for (int i = 1; i <= n; i++) {
            red = (greenSum[i] - greenSum[Math.max(0, i - a)] + mod) % mod;
            green = (redSum[i] - redSum[Math.max(0, i - b)] + mod) % mod;
            redSum[i + 1] = (redSum[i] + red) % mod;
            greenSum[i + 1] = (greenSum[i] + green) % mod;  // viz: len
        }
        return (red + green) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(countSets(n, a, b));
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

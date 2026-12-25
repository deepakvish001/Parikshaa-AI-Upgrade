import java.io.*;
import java.util.*;

public class Main {
    // Return how many x in 1..n use the same ink as k * x.
    static long countSameInk(long n, int k, int[] w) {
        char[] s = Long.toString(n).toCharArray();
        int size = s.length;
        int shift = 200, width = 401;
        long[] states = new long[k * 2 * width];
        states[shift] = 1;
        long total = 0;
        for (int i = 0; i < size; i++) {
            int a = s[size - 1 - i] - '0';
            long[] following = new long[k * 2 * width];
            for (int carry = 0; carry < k; carry++) {
                for (int over = 0; over < 2; over++) {
                    int base = (carry * 2 + over) * width;
                    for (int d = 0; d < 10; d++) {
                        int value = k * d + carry;
                        int delta = w[value % 10] - w[d];
                        int up = value / 10;
                        int greater = d == a ? over : (d > a ? 1 : 0);
                        if (d > 0 && (i + 1 < size || greater == 0)) {
                            int extra = delta;
                            for (int rest = up; rest > 0; rest /= 10) extra += w[rest % 10];
                            if (Math.abs(extra) <= shift) total += states[base + shift - extra];  // viz: hit
                        }
                        if (i + 1 < size) {
                            int to = (up * 2 + greater) * width;
                            for (int x = 0; x < width; x++)
                                if (states[base + x] != 0) following[to + x + delta] += states[base + x];
                        }
                    }
                }
            }
            states = following;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        int[] w = new int[10];
        for (int i = 0; i < 10; i++) w[i] = in.nextInt();
        System.out.println(countSameInk(n, k, w));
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

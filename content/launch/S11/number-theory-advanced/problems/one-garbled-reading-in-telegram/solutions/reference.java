import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (b %= P; e > 0; e >>= 1, b = b * b % P)
            if ((e & 1) == 1) r = r * b % P;
        return r;
    }

    // Return {hour, true value} of the changed reading, or {0, 0}. y[0] is the reading of hour 1.
    static long[] findGarbled(int d, long[] y) {
        int order = d + 1;
        long[] inverse = new long[order + 2], choose = new long[order + 1];
        inverse[1] = 1;
        for (int i = 2; i <= order; i++) inverse[i] = P - (P / i) * inverse[(int) (P % i)] % P;
        choose[0] = 1;
        for (int t = 0; t < order; t++) choose[t + 1] = choose[t] * (order - t) % P * inverse[t + 1] % P;
        long first = 0, second = 0;
        for (int t = 0; t <= order; t++) {
            long c = (order - t) % 2 == 0 ? choose[t] : P - choose[t];
            first = (first + c * y[t]) % P;  // viz: add
            second = (second + c * y[t + 1]) % P;
        }
        if (first == 0 && second == 0) return new long[] {0, 0};
        long hour = (second * (d + 3) - first + P) % P * power((second - first + P) % P, P - 2) % P;
        long error = second;
        if (hour <= d + 2) {
            int t = (int) hour - 1;
            long c = (order - t) % 2 == 0 ? choose[t] : P - choose[t];
            error = first * power(c, P - 2) % P;
        }
        return new long[] {hour, (y[(int) hour - 1] - error + P) % P};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt();
        long[] y = new long[d + 3];
        for (int i = 0; i < d + 3; i++) y[i] = in.nextLong();
        long[] answer = findGarbled(d, y);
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

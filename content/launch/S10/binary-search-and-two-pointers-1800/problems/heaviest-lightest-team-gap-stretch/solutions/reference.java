import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1 << 17;
    static int[] number = new int[SIZE + 1];
    static long[] total = new long[SIZE + 1];

    static void change(int v, int sign) {
        for (int i = v; i <= SIZE; i += i & -i) {
            number[i] += sign;
            total[i] += (long) sign * v;
        }
    }

    static long smallest(int c) {
        int at = 0;
        long got = 0;
        for (int step = SIZE; step > 0; step >>= 1) {
            int nxt = at + step;
            if (nxt <= SIZE && number[nxt] < c) {
                at = nxt;
                c -= number[nxt];
                got += total[nxt];
            }
        }
        return got + (long) c * (at + 1);
    }

    static int longestFair(int n, int t, long d, int[] w) {
        int left = 0, best = 0;
        long inside = 0;
        for (int right = 0; right < n; right++) {
            change(w[right], 1);
            inside += w[right];
            int length = right - left + 1;
            while (length > t) {
                long gap = inside - smallest(length - t) - smallest(t);
                if (gap <= d) break;
                change(w[left], -1);
                inside -= w[left];
                left++;
                length--;
            }
            if (length >= t && length > best) best = length;
            length = right - left + 1;  // viz: keep
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), t = in.nextInt();
        long d = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(longestFair(n, t, d, w));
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

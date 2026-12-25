import java.io.*;
import java.util.*;

public class Main {
    static class Starts {
        int[] rnk;
        int[][] table = new int[20][];

        Starts(char[] s) {
            int n = s.length;
            rnk = new int[n];
            long base = Math.max(n, 26) + 1;
            for (int i = 0; i < n; i++) rnk[i] = s[i] - 'a';
            long[] keys = new long[n];
            for (int k = 1, r = 0; r < n - 1; k *= 2) {
                for (int i = 0; i < n; i++) keys[i] = (rnk[i] * base + (i + k < n ? rnk[i + k] + 1 : 0)) * n + i;
                Arrays.sort(keys);
                r = -1;
                long last = -1;
                for (long key : keys) {
                    if (key / n != last) {
                        last = key / n;
                        r++;
                    }
                    rnk[(int) (key % n)] = r;
                }
            }
            int[] order = new int[n], common = new int[Math.max(1, n - 1)];
            for (int i = 0; i < n; i++) order[rnk[i]] = i;
            for (int i = 0, h = 0; i < n; i++) {
                if (rnk[i] == n - 1) {
                    h = 0;
                    continue;
                }
                int j = order[rnk[i] + 1];
                while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
                common[rnk[i]] = h;
                if (h > 0) h--;
            }
            table[0] = common;
            for (int t = 0, step = 1; 2 * step <= common.length; t++, step *= 2) {
                int[] low = table[t], high = new int[low.length - step];
                for (int i = 0; i < high.length; i++) high[i] = Math.min(low[i], low[i + step]);
                table[t + 1] = high;
            }
        }

        int same(int i, int j) {
            int a = Math.min(rnk[i], rnk[j]), b = Math.max(rnk[i], rnk[j]);
            int h = 31 - Integer.numberOfLeadingZeros(b - a);
            return Math.min(table[h][a], table[h][b - (1 << h)]);
        }
    }

    static long framePairs(String s) {
        int n = s.length();
        if (n == 1) return 0;
        char[] text = s.toCharArray();
        Starts front = new Starts(text), back = new Starts(new StringBuilder(s).reverse().toString().toCharArray());
        long ways = 0, now = 0;
        long[] sizes = new long[n], times = new long[n];
        int top = 0;
        for (int size : front.table[0]) {
            long many = 1;
            while (top > 0 && sizes[top - 1] >= size) {
                top--;
                now -= sizes[top] * times[top];
                many += times[top];
            }
            sizes[top] = size;
            times[top++] = many;
            now += size * many;
            ways += now;
        }
        for (int d = 1; d <= (n - 1) / 2; d++) {
            int p = 0;  // viz: distance
            while (p + d < n) {
                if (text[p] != text[p + d]) {
                    p += d;
                    continue;
                }
                int ahead = front.same(p, p + d);
                long run = ahead;
                if (p > 0) run += back.same(n - p, n - p - d);
                if (run > d) ways -= (run - d) * (run - d + 1) / 2;
                p = ((p + ahead) / d + 1) * d;
            }
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(framePairs(in.next()));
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

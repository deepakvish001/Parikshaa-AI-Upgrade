import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353;
    static int size;
    static long[] product, total;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static void pull(int k) {
        product[k] = product[2 * k] * product[2 * k + 1] % M;
        total[k] = (total[2 * k] + product[2 * k] * total[2 * k + 1]) % M;  // viz: up
    }

    static long stretch(int a, int b) {
        long leftP = 1, leftS = 0, rightP = 1, rightS = 0;
        for (int lo = size + a - 1, hi = size + b; lo < hi; lo >>= 1, hi >>= 1) {
            if ((lo & 1) == 1) {
                leftS = (leftS + leftP * total[lo]) % M;  // viz: left
                leftP = leftP * product[lo] % M;
                lo++;
            }
            if ((hi & 1) == 1) {
                hi--;
                rightS = (total[hi] + product[hi] * rightS) % M;  // viz: right
                rightP = product[hi] * rightP % M;
            }
        }
        return (leftS + leftP * rightS) % M;
    }
    // p[0] is unused. An operation is {1, i, x, 0} or {2, l, s, r}. Return one value for every type 2.
    static List<Long> letterChances(int[] p, int[][] ops) {
        int n = p.length - 1;
        long[] ratio = new long[100];
        for (int x = 1; x < 100; x++) ratio[x] = (100 - x) * power(x, M - 2) % M;
        size = 1;
        while (size < n) size *= 2;
        product = new long[2 * size];
        total = new long[2 * size];
        Arrays.fill(product, 1);
        for (int i = 1; i <= n; i++) product[size + i - 1] = total[size + i - 1] = ratio[p[i]];
        for (int k = size - 1; k > 0; k--) pull(k);
        List<Long> out = new ArrayList<>();
        for (int[] op : ops) {
            if (op[0] == 1) {
                int k = size + op[1] - 1;
                product[k] = total[k] = ratio[op[2]];
                for (k /= 2; k > 0; k /= 2) pull(k);
            } else {
                long top = 1 + stretch(op[1] + 1, op[2] - 1);
                long bottom = 1 + stretch(op[1] + 1, op[3] - 1);
                out.add(top % M * power(bottom % M, M - 2) % M);  // viz: answer
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
            op[2] = in.nextInt();
            if (op[0] == 2) op[3] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : letterChances(p, ops)) text.append(x).append('\n');
        System.out.print(text);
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

import java.io.*;
import java.util.*;

public class Main {
    // ops[j] = {t, i, x}; posts are numbered from 1. Return the answers of the type 2 requests.
    static List<Integer> convoyEnds(long[] v, long[][] ops) {
        int n = v.length, size = 1;
        while (size < n) size *= 2;
        long[] total = new long[2 * size], big = new long[2 * size];
        for (int i = 0; i < n; i++) total[size + i] = big[size + i] = v[i];
        for (int k = size - 1; k > 0; k--) {
            total[k] = total[2 * k] + total[2 * k + 1];
            big[k] = Math.max(big[2 * k], big[2 * k + 1]);
        }
        List<Integer> out = new ArrayList<>();
        for (long[] op : ops) {
            int k = size + (int) op[1] - 1;
            long x = op[2];
            if (op[0] == 1) {
                total[k] = big[k] = x;
                for (k /= 2; k > 0; k /= 2) {
                    total[k] = total[2 * k] + total[2 * k + 1];
                    big[k] = Math.max(big[2 * k], big[2 * k + 1]);
                }
                continue;
            }
            long s = 0, m = 0;
            int ans = -1;
            while (true) {
                long top = Math.max(m, big[k]);
                if (s + total[k] - top >= x) {
                    while (k < size) {
                        k *= 2;
                        top = Math.max(m, big[k]);
                        if (s + total[k] - top < x) {
                            s += total[k];
                            m = top;
                            k++;
                        }
                    }
                    ans = k - size + 1;
                    break;
                }
                s += total[k];  // viz: skip
                m = top;
                while ((k & 1) == 1) k /= 2;
                if (k == 0) break;
                k++;
            }
            out.add(ans);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        long[][] ops = new long[q][3];
        for (long[] op : ops) for (int j = 0; j < 3; j++) op[j] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (int r : convoyEnds(v, ops)) sb.append(r).append('\n');
        System.out.print(sb);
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

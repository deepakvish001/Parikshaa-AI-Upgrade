import java.io.*;
import java.util.*;

public class Main {
    // q[i] is {n, r}. Return one answer for each, modulo 1000000007.
    static long[] sackPiles(int[][] q) {
        final long mod = 1000000007L;
        int top = 0;
        for (int[] p : q) top = Math.max(top, p[0]);
        int m = 0;
        long[] gap = new long[1000];
        int[] sg = new int[1000];
        for (long k = 1; k * (3 * k - 1) / 2 <= top; k++) {
            int sign = k % 2 == 0 ? 1 : -1;
            gap[m] = k * (3 * k - 1) / 2;
            sg[m++] = sign;
            gap[m] = k * (3 * k + 1) / 2;
            sg[m++] = sign;
        }
        long[] part = new long[top + 1];
        part[0] = 1;
        for (int i = 1; i <= top; i++) {
            long total = 0;
            for (int j = 0; j < m && gap[j] <= i; j++) total -= sg[j] * part[(int) (i - gap[j])];
            part[i] = (total % mod + mod) % mod;
        }
        long[] answers = new long[q.length];
        for (int x = 0; x < q.length; x++) {
            int n = q[x][0];
            long total = part[n];
            for (int j = 0; j < m; j++) {
                long cut = gap[j] * (q[x][1] + 1L);
                if (cut > n) break;
                total += sg[j] * part[(int) (n - cut)];  // viz: jump
            }
            answers[x] = (total % mod + mod) % mod;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] q = new int[t][2];
        for (int[] p : q) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long a : sackPiles(q)) out.append(a).append('\n');
        System.out.print(out);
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

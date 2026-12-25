import java.io.*;
import java.util.*;

public class Main {
    // a[j], b[j] are the coolies of chat j+1. Return the n answers.
    static int[] enoughAt(int n, int k, int[] a, int[] b) {
        int[] answer = new int[n];
        if (k == 1) return answer;
        Arrays.fill(answer, -1);
        int words = (n + 63) / 64, width = 1;
        while ((1 << width) <= n) width++;
        int start = (1 << width) - (k - 1);
        long[][] know = new long[n][words];
        long[][] planes = new long[words][width];
        long[] waiting = new long[words];
        Arrays.fill(waiting, -1L);
        for (int i = 0; i < n; i++) know[i][i / 64] |= 1L << (i % 64);
        for (int w = 0; w < words; w++)
            for (int p = 0; p < width; p++)
                if ((start >> p & 1) != 0) planes[w][p] = -1L;
        for (int j = 0; j < a.length; j++) {
            long[] u = know[a[j] - 1], v = know[b[j] - 1];
            for (int w = 0; w < words; w++) {
                long both = u[w] | v[w];
                long freshU = both ^ u[w], freshV = both ^ v[w];
                if ((freshU | freshV) == 0) continue;
                u[w] = both;
                v[w] = both;
                long[] plane = planes[w];
                for (int side = 0; side < 2; side++) {
                    long carry = side == 0 ? freshU : freshV;
                    for (int p = 0; carry != 0 && p < width; p++) {
                        long old = plane[p];
                        plane[p] = old ^ carry;
                        carry &= old;
                    }
                    long done = carry & waiting[w];  // viz: chat
                    waiting[w] ^= done;
                    while (done != 0) {
                        answer[w * 64 + Long.numberOfTrailingZeros(done)] = j + 1;
                        done &= done - 1;
                    }
                }
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : enoughAt(n, k, a, b)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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

import java.io.*;
import java.util.*;

public class Main {
    static int longest(int[] a, int[][] big, int l, int r) {
        int k = 31 - Integer.numberOfLeadingZeros(r - l);
        int p = big[k][l], q = big[k][r - (1 << k)];
        return a[p] >= a[q] ? p : q;
    }

    // Return the best frame length for every query {l, r} (1-based), 0 when there is none.
    static long[] evenFrames(int[] a, int[][] queries) {
        int n = a.length, levels = 32 - Integer.numberOfLeadingZeros(n);
        long[] total = new long[n + 1];
        int[] odds = new int[n + 1];
        int[][] big = new int[levels][n], small = new int[levels][n];
        for (int i = 0; i < n; i++) {
            total[i + 1] = total[i] + a[i];
            odds[i + 1] = odds[i] + (a[i] & 1);
            big[0][i] = i;
            small[0][i] = (a[i] & 1) == 1 ? a[i] : Integer.MAX_VALUE;
        }
        for (int k = 1; k < levels; k++) {
            int half = 1 << (k - 1);
            for (int i = 0; i + 2 * half <= n; i++) {
                int p = big[k - 1][i], q = big[k - 1][i + half];
                big[k][i] = a[p] >= a[q] ? p : q;
                small[k][i] = Math.min(small[k - 1][i], small[k - 1][i + half]);
            }
        }
        long[] answer = new long[queries.length];
        int[][] parts = new int[200][];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0] - 1, r = queries[j][1];
            int k = 31 - Integer.numberOfLeadingZeros(r - l);
            int odd = Math.min(small[k][l], small[k][r - (1 << k)]);
            long length = total[r] - total[l];
            int oddLeft = odds[r] - odds[l], held = 0;
            parts[held++] = new int[] {longest(a, big, l, r), l, r};
            while (held > 0) {
                int at = 0;
                for (int i = 1; i < held; i++) {
                    if (a[parts[i][0]] > a[parts[at][0]]) at = i;
                }
                int p = parts[at][0], from = parts[at][1], to = parts[at][2];
                long top = a[p];  // viz: look
                long cut = (length & 1) == 1 ? odd : 0;
                if (top < length - top - cut && !(cut == top && oddLeft == 1)) {
                    answer[j] = length - cut;
                    break;
                }
                length -= top;
                oddLeft -= (int) (top & 1);
                parts[at] = parts[--held];
                if (from < p) parts[held++] = new int[] {longest(a, big, from, p), from, p};
                if (p + 1 < to) parts[held++] = new int[] {longest(a, big, p + 1, to), p + 1, to};
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            query[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : evenFrames(a, queries)) out.append(x).append('\n');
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

import java.io.*;
import java.util.*;

public class Main {
    // entry j is (e[j][0], e[j][1], e[j][2], e[j][3]); return the answers to the kind 2 entries
    static long[] interestDue(int[][] e) {
        int n = e.length, top = 100000, asked = 0, usedCount = 0;
        long[] sumW = new long[top + 1], sumWD = new long[top + 1], got = new long[n];
        int[] order = new int[n], merged = new int[n], used = new int[n], day = new int[n];
        for (int i = 0; i < n; i++) {
            order[i] = i;
            day[i] = e[i][1];
        }
        for (int width = 1; width < n; width *= 2) {
            for (int lo = 0; lo + width < n; lo += 2 * width) {
                int mid = lo + width, hi = Math.min(lo + 2 * width, n);
                int i = lo, out = lo;
                usedCount = 0;
                for (int q = mid; q < hi; q++) {
                    int j = order[q];
                    while (i < mid && day[order[i]] <= day[j]) {
                        int[] x = e[order[i]];
                        merged[out++] = order[i++];
                        if (x[0] != 1) continue;
                        used[usedCount++] = x[2];
                        for (int k = x[2]; k <= top; k += k & -k) {
                            sumW[k] += x[3];
                            sumWD[k] += (long) x[3] * x[1];
                        }
                    }
                    merged[out++] = j;
                    if (e[j][0] != 2) continue;
                    long a = 0, b = 0;
                    for (int k = e[j][3]; k > 0; k &= k - 1) { a += sumW[k]; b += sumWD[k]; }
                    for (int k = e[j][2] - 1; k > 0; k &= k - 1) { a -= sumW[k]; b -= sumWD[k]; }
                    got[j] += day[j] * a - b;  // viz: ask
                }
                for (int t = 0; t < usedCount; t++)
                    for (int k = used[t]; k <= top && sumW[k] != 0; k += k & -k) { sumW[k] = 0; sumWD[k] = 0; }
                while (i < mid) merged[out++] = order[i++];
                System.arraycopy(merged, lo, order, lo, hi - lo);
            }
        }
        for (int i = 0; i < n; i++)
            if (e[i][0] == 2) asked++;
        long[] res = new long[asked];
        int at = 0;
        for (int i = 0; i < n; i++)
            if (e[i][0] == 2) res[at++] = got[i];
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] e = new int[q][4];
        for (int i = 0; i < q; i++)
            for (int k = 0; k < 4; k++) e[i][k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long v : interestDue(e)) sb.append(v).append('\n');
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

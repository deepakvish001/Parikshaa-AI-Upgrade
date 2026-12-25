import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the note of customer i. Return the number of good shifts.
    static long goodShifts(int[] a) {
        int n = a.length, size = 1;
        while (size < n) size *= 2;
        final int FAR = 1000000000;
        int[] top = new int[2 * size], low = new int[2 * size], worst = new int[2 * size];
        Arrays.fill(top, -FAR);
        Arrays.fill(low, FAR);
        Arrays.fill(worst, FAR);
        int[] A = new int[n + 1], B = new int[n + 1];
        for (int i = 0; i < n; i++) {
            A[i + 1] = A[i] + (a[i] == 50 ? 1 : -1);
            B[i + 1] = B[i] + (a[i] == 200 ? 1 : a[i] == 100 ? -1 : 0);
            top[size + i] = B[i + 1];
            low[size + i] = A[i + 1];
            worst[size + i] = A[i + 1] - 2 * B[i + 1];
        }
        for (int p = size - 1; p > 0; p--) {
            top[p] = Math.max(top[2 * p], top[2 * p + 1]);
            low[p] = Math.min(low[2 * p], low[2 * p + 1]);
            worst[p] = Math.min(Math.min(worst[2 * p], worst[2 * p + 1]), low[2 * p + 1] - 2 * top[2 * p]);
        }
        long good = 0;
        for (int l = 0; l < n; l++) {
            int need = A[l] - 2 * B[l], high = B[l], p = size + l, end = n;
            while (true) {
                while ((p & 1) == 0) p >>= 1;
                if (worst[p] >= need && low[p] - 2 * high >= need) {
                    high = Math.max(high, top[p]);
                    p++;
                    if ((p & (p - 1)) == 0) break;
                    continue;
                }
                while (p < size) {
                    p *= 2;
                    if (worst[p] >= need && low[p] - 2 * high >= need) {
                        high = Math.max(high, top[p]);
                        p++;
                    }
                }
                end = Math.min(n, p - size);
                break;
            }
            good += end - l;  // viz: start
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(goodShifts(a));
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

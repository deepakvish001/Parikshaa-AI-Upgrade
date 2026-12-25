import java.io.*;
import java.util.*;

public class Main {
    // a[i] coins lie on square x[i]. Return the number of pushes.
    static long totalPushes(int[] x, int[] a) {
        int n = x.length, all = 0;
        long[][] piles = new long[n][];
        for (int i = 0; i < n; i++) {
            piles[i] = new long[] {x[i], a[i]};
            all += a[i];
        }
        Arrays.sort(piles, (p, q) -> Long.compare(p[0], q[0]));
        final long FAR = 4000000000L;
        // empty squares as segments: left of the current square, and from it to the right; the nearest is on top
        int size = 2 * n + 2 * all + 5, lt = 1, rt = 1;
        long[] leftLo = new long[size], leftHi = new long[size], rightLo = new long[size], rightHi = new long[size];
        leftLo[0] = -FAR;
        leftHi[0] = piles[0][0] - 1;
        rightLo[0] = piles[0][0];
        rightHi[0] = FAR;
        long pushes = 0;
        for (long[] pile : piles) {
            long at = pile[0];
            while (rightLo[rt - 1] < at) {
                long lo = rightLo[rt - 1], hi = rightHi[rt - 1];
                leftLo[lt] = lo;
                leftHi[lt++] = Math.min(hi, at - 1);
                if (hi < at) rt--;
                else rightLo[rt - 1] = at;
            }
            for (long c = 0; c < pile[1]; c++) {
                long r = rightLo[rt - 1]++;
                if (rightLo[rt - 1] > rightHi[rt - 1]) rt--;
                if (r == at) continue;
                long l = leftHi[lt - 1]--;
                if (leftLo[lt - 1] > leftHi[lt - 1]) lt--;
                pushes = (int) pushes + (int) ((at - l) * (r - at));  // viz: coin
                long hole = l + r - at;
                if (hole < at) {
                    leftLo[lt] = hole;
                    leftHi[lt++] = hole;
                } else {
                    rightLo[rt] = hole;
                    rightHi[rt++] = hole;
                }
            }
        }
        return pushes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], a = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            a[i] = in.nextInt();
        }
        System.out.println(totalPushes(x, a));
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

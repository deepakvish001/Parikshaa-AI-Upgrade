import java.io.*;
import java.util.*;

public class Main {
    // Return {smallest gap, smallest stamina of a rider who can rest}.
    static int[] restRider(int n, int[] a) {
        int[] b = a.clone();
        Arrays.sort(b);
        int m = n / 2, top = 1000000000;
        int[] preHi = new int[m + 1], preLo = new int[m + 1], qHi = new int[m + 1], qLo = new int[m + 1];
        int[] rHi = new int[m + 1], rLo = new int[m + 1];
        preLo[0] = top;
        qLo[m] = top;
        rLo[m] = top;
        for (int i = 0; i < m; i++) {
            int s = b[i] + b[2 * m - i];
            preHi[i + 1] = Math.max(preHi[i], s);
            preLo[i + 1] = Math.min(preLo[i], s);
        }
        for (int i = m - 1; i >= 0; i--) {
            int s = b[i + 1] + b[2 * m - i];
            qHi[i] = Math.max(qHi[i + 1], s);
            qLo[i] = Math.min(qLo[i + 1], s);
            int t = b[i] + b[2 * m - 1 - i];
            rHi[i] = Math.max(rHi[i + 1], t);
            rLo[i] = Math.min(rLo[i + 1], t);
        }
        int best = top, who = 0;
        for (int r = 0; r < n; r++) {
            int gap;
            if (r <= m) {
                gap = Math.max(preHi[r], qHi[r]) - Math.min(preLo[r], qLo[r]);  // viz: try
            } else {
                int k = 2 * m - r;
                gap = Math.max(preHi[k], rHi[k]) - Math.min(preLo[k], rLo[k]);  // viz: late
            }
            if (gap < best) {
                best = gap;
                who = b[r];
            }
        }
        return new int[] {best, who};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = restRider(n, a);
        System.out.println(answer[0] + " " + answer[1]);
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

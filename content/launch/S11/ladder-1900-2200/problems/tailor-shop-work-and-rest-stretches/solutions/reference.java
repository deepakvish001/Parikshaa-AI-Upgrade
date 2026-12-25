import java.io.*;
import java.util.*;

public class Main {
    static long bestEarning(int n, int a, int b, int c, int d, int[] v) {
        long low = -1000000000000000000L;
        long[] pre = new long[n + 1], work = new long[n + 1], rest = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + v[i];
        for (int i = 1; i <= n; i++) work[i] = rest[i] = low;
        int[] qr = new int[n + 1], qw = new int[n + 1];
        int hr = 0, tr = 0, hw = 0, tw = 0;
        for (int i = 1; i <= n; i++) {
            int j = i - a;
            if (j >= 0 && rest[j] > low) {
                while (tr > hr && rest[qr[tr - 1]] - pre[qr[tr - 1]] <= rest[j] - pre[j]) tr--;
                qr[tr++] = j;
            }
            while (tr > hr && qr[hr] < i - b) hr++;
            j = i - c;
            if (j >= 0 && work[j] > low) {
                while (tw > hw && work[qw[tw - 1]] <= work[j]) tw--;
                qw[tw++] = j;
            }
            while (tw > hw && qw[hw] < i - d) hw++;
            if (tr > hr) work[i] = rest[qr[hr]] - pre[qr[hr]] + pre[i];
            if (tw > hw) rest[i] = work[qw[hw]];  // viz: day
        }
        return Math.max(-1L, Math.max(work[n], rest[n]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt(), c = in.nextInt(), d = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestEarning(n, a, b, c, d, v));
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

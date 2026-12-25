import java.io.*;
import java.util.*;

public class Main {
    // Customer i has window l[i]..r[i] and needs p[i] minutes. Return {served, t}.
    static int[] bestBreak(int n, int T, int d, int[] l, int[] r, int[] p) {
        int last = T - d;
        int[] begins = new int[n];
        int[] ends = new int[n];
        int m = 0;
        for (int i = 0; i < n; i++) {
            int lo = Math.max(0, r[i] - p[i] - d + 1);
            int hi = Math.min(last, l[i] + p[i] - 1);
            if (lo <= hi) {
                begins[m] = lo;
                ends[m] = hi + 1;
                m++;
            }
        }
        Arrays.sort(begins, 0, m);
        Arrays.sort(ends, 0, m);
        int lost = n + 1, when = 0, opened = 0, closed = 0;
        for (int k = -1; k < m; k++) {
            int t = k < 0 ? 0 : ends[k];
            if (t > last) break;
            while (opened < m && begins[opened] <= t) opened++;
            while (closed < m && ends[closed] <= t) closed++;
            if (opened - closed < lost) {  // viz: check
                lost = opened - closed;
                when = t;
            }
        }
        return new int[] {n - lost, when};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int T = in.nextInt();
        int d = in.nextInt();
        int[] l = new int[n];
        int[] r = new int[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        int[] answer = bestBreak(n, T, d, l, r, p);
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

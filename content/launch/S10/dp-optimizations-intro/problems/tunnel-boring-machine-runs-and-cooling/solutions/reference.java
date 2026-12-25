import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the profit of hour i (0-indexed). Runs last l..r hours; rest g after a run of at most m hours, else h.
    static long bestDig(int n, int l, int m, int r, int g, int h, int[] a) {
        long low = -1000000000000000000L;
        long[] p = new long[n + 1];
        long[] freeAt = new long[n + 1];
        long[] shortEnd = new long[n + 1];
        long[] longEnd = new long[n + 1];
        for (int i = 1; i <= n; i++) p[i] = p[i - 1] + a[i - 1];
        int[] near = new int[n + 1];
        int[] far = new int[n + 1];
        int nh = 0, nt = 0, fh = 0, ft = 0;
        long answer = 0;
        for (int e = 1; e <= n; e++) {
            shortEnd[e] = low;
            longEnd[e] = low;
            if (e > 1) {
                long best = freeAt[e - 1];
                if (e - 1 - g >= 1) best = Math.max(best, shortEnd[e - 1 - g]);
                if (e - 1 - h >= 1) best = Math.max(best, longEnd[e - 1 - h]);
                freeAt[e] = best;
            }
            int s = e - l + 1;
            if (s >= 1) {
                while (nt > nh && freeAt[near[nt - 1]] - p[near[nt - 1] - 1] <= freeAt[s] - p[s - 1]) nt--;
                near[nt++] = s;
            }
            while (nt > nh && near[nh] < e - m + 1) nh++;
            s = e - m;
            if (s >= 1) {
                while (ft > fh && freeAt[far[ft - 1]] - p[far[ft - 1] - 1] <= freeAt[s] - p[s - 1]) ft--;
                far[ft++] = s;
            }
            while (ft > fh && far[fh] < e - r + 1) fh++;
            if (nt > nh) shortEnd[e] = p[e] + freeAt[near[nh]] - p[near[nh] - 1];
            if (ft > fh) longEnd[e] = p[e] + freeAt[far[fh]] - p[far[fh] - 1];
            answer = Math.max(answer, Math.max(shortEnd[e], longEnd[e]));  // viz: hour
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int l = in.nextInt();
        int m = in.nextInt();
        int r = in.nextInt();
        int g = in.nextInt();
        int h = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestDig(n, l, m, r, g, h, a));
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

import java.io.*;
import java.util.*;

public class Main {
    // Return the largest score from tile 1 to tile n with one super jump.
    static long bestScore(int k, int[] point) {
        int n = point.length;
        long low = -1000000000000000000L;
        long[] fr = new long[n], used = new long[n];
        Arrays.fill(fr, low);
        Arrays.fill(used, low);
        fr[0] = point[0];
        int[] freeQ = new int[n], usedQ = new int[n];
        int fh = 0, ft = 1, uh = 0, ut = 1;
        long top = point[0];
        for (int i = 1; i < n; i++) {
            if (fh < ft && freeQ[fh] < i - k) fh++;
            if (uh < ut && usedQ[uh] < i - k) uh++;
            if (fh < ft) fr[i] = fr[freeQ[fh]] + point[i];
            long best = top;
            if (uh < ut) best = Math.max(best, used[usedQ[uh]]);
            used[i] = best + point[i];  // viz: tile
            top = Math.max(top, fr[i]);
            while (ft > fh && fr[freeQ[ft - 1]] <= fr[i]) ft--;
            freeQ[ft++] = i;
            while (ut > uh && used[usedQ[ut - 1]] <= used[i]) ut--;
            usedQ[ut++] = i;
        }
        return Math.max(fr[n - 1], used[n - 1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] point = new int[n];
        for (int i = 0; i < n; i++) point[i] = in.nextInt();
        System.out.println(bestScore(k, point));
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

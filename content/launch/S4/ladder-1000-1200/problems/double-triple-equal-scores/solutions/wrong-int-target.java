import java.io.*;
import java.util.*;

// Mistake: builds the common score core * 2^A * 3^B in an int, then counts the boosters of
// each score from target / x[i]. The target can be far above 2^31 - 1 (for example
// 2^29 * 3^18), so it wraps around and the counts come out wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        int core = 0, big2 = 0, big3 = 0;
        for (int i = 0; i < n; i++) {
            int v = x[i], a = 0, b = 0;
            while (v % 2 == 0) { v /= 2; a++; }
            while (v % 3 == 0) { v /= 3; b++; }
            if (i == 0) core = v;
            else if (v != core) { System.out.println(-1); return; }
            big2 = Math.max(big2, a);
            big3 = Math.max(big3, b);
        }
        int target = core;
        for (int k = 0; k < big2; k++) target *= 2;
        for (int k = 0; k < big3; k++) target *= 3;
        long runs = 0;
        for (int i = 0; i < n; i++) {
            int q = target / x[i];
            while (q != 0 && q % 2 == 0) { q /= 2; runs++; }
            while (q != 0 && q % 3 == 0) { q /= 3; runs++; }
        }
        System.out.println(runs);
    }
}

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

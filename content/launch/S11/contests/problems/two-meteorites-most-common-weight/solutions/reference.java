import java.io.*;
import java.util.*;

public class Main {
    // a holds the n weights. Return {total, pairs}.
    static long[] commonWeight(int n, int[] a) {
        int S = 400000;
        int[] freq = new int[S + 1];
        for (int x : a) freq[x]++;
        int[] kinds = new int[2000];
        int d = 0;
        for (int v = 1; v <= S; v++)
            if (freq[v] > 0) kinds[d++] = v;
        long[] ways = new long[2 * S + 1];
        for (int i = 0; i < d; i++) {
            for (int j = i; j < d; j++) {
                long cx = freq[kinds[i]], cy = freq[kinds[j]];
                long add = i == j ? cx * (cx - 1) / 2 : cx * cy;
                ways[kinds[i] + kinds[j]] += add;  // viz: join
            }
        }
        int best = 0;
        for (int s = 1; s <= 2 * S; s++)
            if (ways[s] > ways[best]) best = s;
        return new long[] {best, ways[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] r = commonWeight(n, a);
        System.out.println(r[0] + " " + r[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    static int[] usableMixes(int m, int k, int[] a, int[] s) {
        int size = 1 << m;
        int[][] f = new int[k + 1][size];
        for (int x : a) f[0][x]++;
        for (int b = 0; b < m; b++)
            for (int low = 0; low < size; low++) {
                if ((low >> b & 1) == 1) continue;
                int high = low | (1 << b);
                for (int j = k; j >= 0; j--) {
                    int old = f[j][low];
                    if (j > 0) f[j][low] += f[j - 1][high];
                    f[j][high] += old;  // viz: add
                }
            }
        int[] out = new int[s.length];
        for (int i = 0; i < s.length; i++)
            for (int j = 0; j <= k; j++) out[i] += f[j][s[i]];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] a = new int[n], s = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) s[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int v : usableMixes(m, k, a, s)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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

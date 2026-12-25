import java.io.*;
import java.util.*;

public class Main {
    static int[] bestPartner(int m, int[] a, int[] f, int[] v) {
        int size = 1 << m;
        int[] top = new int[size], who = new int[size], other = new int[size];
        for (int i = 0; i < a.length; i++) {
            int x = a[i], g = f[i], w = v[i];
            if (w > top[x]) {
                if (who[x] != g) other[x] = top[x];
                top[x] = w;
                who[x] = g;
            } else if (g != who[x] && w > other[x]) other[x] = w;
        }
        for (int bit = 0; bit < m; bit++) {
            for (int t = 0; t < size; t++) {
                if ((t >> bit & 1) == 0) continue;
                int s = t ^ (1 << bit);
                int w = top[s], g = who[s];
                if (w == 0) continue;
                if (w > top[t]) {
                    int rest = who[t] != g ? top[t] : other[t];
                    other[t] = Math.max(rest, other[s]);
                    top[t] = w;
                    who[t] = g;
                } else {
                    int rest = g != who[t] ? w : other[s];
                    if (rest > other[t]) other[t] = rest;
                }
            }
        }
        int[] out = new int[a.length];
        for (int i = 0; i < a.length; i++) {
            int t = (size - 1) ^ a[i];
            int price = who[t] != f[i] ? top[t] : other[t];  // viz: ask
            out[i] = price > 0 ? price : -1;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], f = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : bestPartner(m, a, f, v)) sb.append(x).append(' ');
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

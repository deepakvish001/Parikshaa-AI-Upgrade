import java.io.*;
import java.util.*;

public class Main {
    // x, h: the cranes from west to east. p[k], d[k]: moment k. Return the counts.
    static int[] sunlitLamps(long[] x, long[] h, long[] p, long[] d) {
        int n = x.length;
        int[] st = new int[n];
        long[][] limits = new long[n][];
        int top = 0, size = 0, always = 0;
        for (int j = 0; j < n; j++) {
            while (top >= 2) {
                int a = st[top - 2], b = st[top - 1];
                if ((h[a] - h[j]) * (x[j] - x[b]) < (h[b] - h[j]) * (x[j] - x[a])) break;
                top--;
            }
            long rise = -1, run = 1;
            if (top > 0) {
                rise = h[st[top - 1]] - h[j];
                run = x[j] - x[st[top - 1]];
            }
            if (rise < 0) always++;
            else limits[size++] = new long[] {rise, run};
            st[top++] = j;  // viz: add
        }
        Arrays.sort(limits, 0, size, (s, t) -> Long.compare(s[0] * t[1], t[0] * s[1]));
        int[] counts = new int[p.length];
        for (int k = 0; k < p.length; k++) {
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2;
                if (limits[mid][0] * d[k] < p[k] * limits[mid][1]) low = mid + 1;
                else high = mid;
            }
            counts[k] = always + low;
        }
        return counts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] x = new long[n], h = new long[n], p = new long[q], d = new long[q];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            h[i] = in.nextLong();
        }
        for (int k = 0; k < q; k++) {
            p[k] = in.nextLong();
            d[k] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int c : sunlitLamps(x, h, p, d)) out.append(c).append(' ');
        System.out.println(out.toString().trim());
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

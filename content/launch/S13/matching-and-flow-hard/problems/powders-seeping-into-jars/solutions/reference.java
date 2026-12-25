import java.io.*;
import java.util.*;

public class Main {
    // Jar i holds a[i] grams and has width t[i]; powder j has b[j] grams and fineness s[j].
    static long leastMinutes(long[] a, long[] t, long[] b, long[] s) {
        int n = a.length, m = b.length;
        long spare = Arrays.stream(a).sum() - Arrays.stream(b).sum();
        if (spare < 0) return -1;
        Integer[] jars = new Integer[n], order = new Integer[m];
        for (int i = 0; i < n; i++) jars[i] = i;
        for (int j = 0; j < m; j++) order[j] = j;
        Arrays.sort(jars, (x, y) -> Long.compare(a[y] * t[x], a[x] * t[y]));
        Arrays.sort(order, (x, y) -> Long.compare(b[x] * s[y], b[y] * s[x]));
        long k = 1, held = 0, width = 0, done = 0, fine = Arrays.stream(s).sum();
        int j = 0;
        for (int i : jars) {
            held += a[i];
            width += t[i];  // viz: jar
            long need = held - spare;
            if (need <= 0) continue;
            while ((need - done) * s[order[j]] > fine * b[order[j]]) {
                done += b[order[j]];
                fine -= s[order[j]];
                j++;
            }
            long part = fine * width;
            k = Math.max(k, (need - done + part - 1) / part);
        }
        return k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], t = new long[n], b = new long[m], s = new long[m];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            t[i] = in.nextLong();
        }
        for (int j = 0; j < m; j++) {
            b[j] = in.nextLong();
            s[j] = in.nextLong();
        }
        System.out.println(leastMinutes(a, t, b, s));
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

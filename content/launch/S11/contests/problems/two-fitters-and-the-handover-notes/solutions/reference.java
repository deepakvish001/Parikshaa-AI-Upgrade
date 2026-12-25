import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i] are the minutes Meera and Kabir need for pump i. Return the earliest end time.
    static int earliestFinish(int[] a, int[] b, int s) {
        final int NONE = 1000000000;
        int n = a.length, cap = 0;
        for (int v : a) cap += v + s;
        int[] meera = new int[cap + 1], kabir = new int[cap + 1], nm = new int[cap + 1], nk = new int[cap + 1];
        Arrays.fill(meera, NONE);
        Arrays.fill(kabir, NONE);
        meera[a[0]] = 0;
        kabir[0] = b[0];
        for (int i = 1; i < n; i++) {
            int x = a[i], y = b[i];
            for (int t = 0; t <= cap; t++) {
                int stay = t >= x ? meera[t - x] : NONE;
                int come = t >= x + s ? kabir[t - x - s] : NONE;
                nm[t] = Math.min(stay, come);  // viz: meera
                nk[t] = Math.min(kabir[t] + y, meera[t] + y + s);  // viz: kabir
            }
            int[] tmp = meera;
            meera = nm;
            nm = tmp;
            tmp = kabir;
            kabir = nk;
            nk = tmp;
        }
        int best = NONE;
        for (int t = 0; t <= cap; t++) best = Math.min(best, Math.max(t, Math.min(meera[t], kabir[t])));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(earliestFinish(a, b, s));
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

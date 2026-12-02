import java.io.*;
import java.util.*;

// Mistake: every prime i writes spf[j] = i for all its multiples, without checking whether a
// smaller prime got there first. The last prime to reach j is the LARGEST one, so the program
// peels off the largest prime first and prints the factors in decreasing order.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] xs = new int[q];
        int m = 1;
        for (int i = 0; i < q; i++) {
            xs[i] = in.nextInt();
            m = Math.max(m, xs[i]);
        }
        int[] spf = new int[m + 1];
        for (int v = 0; v <= m; v++) spf[v] = v;
        for (int i = 2; i <= m; i++) {
            if (spf[i] == i) {
                for (int j = 2 * i; j <= m; j += i) spf[j] = i;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int x = xs[i];
            if (x == 1) {
                out.append("1\n");
                continue;
            }
            boolean first = true;
            while (x > 1) {
                int p = spf[x];
                int e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                if (!first) out.append(' ');
                first = false;
                out.append(p).append('^').append(e);
            }
            out.append('\n');
        }
        System.out.print(out);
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

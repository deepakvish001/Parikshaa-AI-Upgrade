import java.io.*;
import java.util.*;

public class Main {
    static int[] weightLog(int n, int a, int b, int lo, int hi) {
        int spare = n - 1 - Math.abs(a - b);
        if (spare < 0 || spare % 2 != 0 || (spare > 0 && lo == hi)) return new int[0];
        int[] log = new int[n];
        int at = 0;
        log[0] = a;
        int step = b > a ? 1 : -1;
        while (log[at] != b) {
            log[at + 1] = log[at] + step;  // viz: walk
            at++;
        }
        int other = b < hi ? b + 1 : b - 1;
        for (int k = 0; k < spare / 2; k++) {
            log[++at] = other;  // viz: away
            log[++at] = b;
        }
        return log;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] log = weightLog(n, a, b, lo, hi);
        StringBuilder out = new StringBuilder();
        if (log.length == 0) out.append(-1);
        for (int w : log) out.append(w).append(' ');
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

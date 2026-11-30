import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads each number with nextInt(). Numbers above 2147483647 do not fit in an
    // int, so Integer.parseInt throws NumberFormatException on the first big n.
    static boolean nextPerm(char[] d) {
        int p = d.length - 2;
        while (p >= 0 && d[p] >= d[p + 1]) p--;
        if (p < 0) return false;
        int q = d.length - 1;
        while (d[q] <= d[p]) q--;
        char tmp = d[p];
        d[p] = d[q];
        d[q] = tmp;
        for (int i = p + 1, j = d.length - 1; i < j; i++, j--) {
            char c = d[i];
            d[i] = d[j];
            d[j] = c;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = in.nextInt();
            char[] d = Integer.toString(n).toCharArray();
            out.append(nextPerm(d) ? Long.parseLong(new String(d)) : -1).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

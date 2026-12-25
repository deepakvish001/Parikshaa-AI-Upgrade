import java.io.*;
import java.util.*;

public class Main {
    // Return {how many cadets can be set by hand, the smallest of them}, or {0, 0}.
    static int[] countCadets(int n, long m, long[] a, long[] b) {
        long total = 0, weighted = 0;
        for (int i = 1; i <= n; i++) {
            long gap = b[i - 1] - a[i - 1];
            total = Math.floorMod(total + gap, m);  // viz: add
            weighted = Math.floorMod(weighted + i * gap, m);
        }
        int found = 0, first = 0;
        for (int i = 1; i <= n; i++) {
            if (i * total % m == weighted) {  // viz: check
                found++;
                if (first == 0) first = i;
            }
        }
        return new int[] {found, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        long[] a = new long[n];
        long[] b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        int[] answer = countCadets(n, m, a, b);
        System.out.println(answer[0] + " " + answer[1]);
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

import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the number of medals of box i + 1. Return {box, medals left} or {0, 0}.
    static int[] winningMove(int n, int[] a) {
        final int M = 1000000;
        int[] low = new int[M + 1];
        for (int q = 2; q <= M; q++)
            if (low[q] == 0)
                for (int m = q; m <= M; m += q)
                    if (low[m] == 0) low[m] = q;
        int s = 0;
        for (int v : a) {
            int x = v;
            while (x > 1) {
                int q = low[x], e = 0;
                while (x % q == 0) { x /= q; e++; }
                s ^= e;  // viz: heap
            }
        }
        if (s == 0) return new int[] {0, 0};
        for (int i = 0; i < n; i++) {
            int x = a[i], rest = a[i], best = a[i];
            while (rest > 1) {
                int q = low[rest], e = 0, pw = 1;
                while (rest % q == 0) { rest /= q; e++; }
                if ((e ^ s) < e) {
                    for (int k = 0; k < e - (e ^ s); k++) pw *= q;
                    if (x / pw < best) best = x / pw;
                }
            }
            if (best < x) return new int[] {i + 1, best};  // viz: move
        }
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = winningMove(n, a);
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

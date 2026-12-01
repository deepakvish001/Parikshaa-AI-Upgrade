import java.io.*;
import java.util.*;

// Mistake: turns the stencil first and compares after, so it tries 90, 180 and 270 but never 0.
// When B is exactly A, it prints a bigger turn (if A has a symmetry) or -1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[][] a = new char[n][];
        String[] b = new String[n];
        for (int i = 0; i < n; i++) a[i] = in.next().toCharArray();
        for (int i = 0; i < n; i++) b[i] = in.next();
        for (int step = 1; step <= 3; step++) {
            char[][] t = new char[n][n];
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) t[i][j] = a[n - 1 - j][i];
            a = t;
            boolean same = true;
            for (int i = 0; i < n && same; i++) same = new String(a[i]).equals(b[i]);
            if (same) {
                System.out.println(90 * step);
                return;
            }
        }
        System.out.println(-1);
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

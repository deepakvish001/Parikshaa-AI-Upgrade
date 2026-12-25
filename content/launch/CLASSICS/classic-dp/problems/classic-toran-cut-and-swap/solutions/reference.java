import java.io.*;
import java.util.*;

public class Main {
    static boolean canRetie(String s, String t) {
        int n = s.length();
        boolean[][][] ok = new boolean[n + 1][n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) ok[1][i][j] = s.charAt(i) == t.charAt(j);
        for (int size = 2; size <= n; size++)
            for (int i = 0; i + size <= n; i++)
                for (int j = 0; j + size <= n; j++) {
                    boolean res = false;
                    for (int k = 1; k < size && !res; k++) {
                        int rest = size - k;
                        res = (ok[k][i][j] && ok[rest][i + k][j + k]) || (ok[k][i][j + rest] && ok[rest][i + k][j]);
                    }
                    ok[size][i][j] = res;  // viz: piece
                }
        return ok[n][0][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        System.out.println(canRetie(s, t) ? "YES" : "NO");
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

import java.io.*;
import java.util.*;

public class Main {
    static long totalHeld(int T, int[] l, int[] r) {
        final long mod = 1000000007L;
        int n = l.length;
        long[] inverse = new long[n + 1];
        inverse[1] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = (mod - mod / i) * inverse[(int) (mod % i)] % mod;
        long[][] starts = new long[T + 2][T + 2], ends = new long[T + 2][T + 2];
        long[][] inside = new long[T + 2][T + 2], best = new long[T + 2][T + 2];
        for (int i = 0; i < n; i++) {
            starts[l[i]][r[i]]++;
            ends[r[i]][l[i]]++;
        }
        for (int x = 1; x <= T; x++) {
            for (int y = 1; y <= T; y++) starts[x][y] += starts[x][y - 1];
            for (int y = T; y >= 1; y--) ends[x][y] += ends[x][y + 1];
        }
        for (int x = T; x >= 1; x--)
            for (int y = 1; y <= T; y++) inside[x][y] = inside[x + 1][y] + starts[x][y];
        for (int len = 1; len <= T; len++) {
            for (int L = 1; L + len - 1 <= T; L++) {
                int R = L + len - 1;
                long total = inside[L][R], value = 0;
                if (total != 0) {
                    long sum = 0;
                    for (int x = L; x <= R; x++) sum = (sum + best[L][x - 1] * starts[x][R] + best[x + 1][R] * ends[x][L]) % mod;
                    value = (1 + sum * inverse[(int) total]) % mod;  // viz: block
                }
                best[L][R] = value;
            }
        }
        long answer = best[1][T];
        for (int i = 2; i <= n; i++) answer = answer * i % mod;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt(), n = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(totalHeld(T, l, r));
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

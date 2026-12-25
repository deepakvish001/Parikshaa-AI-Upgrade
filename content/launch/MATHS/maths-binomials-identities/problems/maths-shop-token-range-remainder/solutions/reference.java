import java.io.*;
import java.util.*;

public class Main {
    static int[][] ch = new int[1000][1000];
    static int[][] up = new int[1000][1000];

    static int prefix(int p, long n, long k) {
        if (k < 0) return 0;
        int[] as = new int[64];
        int[] bs = new int[64];
        int len = 0;
        while (n > 0) {
            as[len] = (int) (n % p);
            bs[len++] = (int) (k % p);
            n /= p;
            k /= p;
        }
        int total = 1, term = 1;
        for (int i = len - 1; i >= 0; i--) {
            int a = as[i], b = bs[i];
            total = (((total - term + p) % p) * up[a][p - 1] + term * up[a][b]) % p;  // viz: digit
            term = term * ch[a][b] % p;
        }
        return total;
    }

    // queries[t] = {n, A, B}. Return the sums modulo p.
    static int[] rangeChoices(int p, long[][] queries) {
        for (int a = 0; a < p; a++) {
            ch[a][0] = 1;
            for (int b = 1; b <= a; b++) ch[a][b] = (ch[a - 1][b - 1] + ch[a - 1][b]) % p;
            int running = 0;
            for (int b = 0; b < p; b++) {
                running = (running + ch[a][b]) % p;
                up[a][b] = running;
            }
        }
        int[] answers = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            long n = queries[t][0], low = queries[t][1], high = queries[t][2];
            answers[t] = (prefix(p, n, high) - prefix(p, n, low - 1) + p) % p;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt();
        int q = in.nextInt();
        long[][] queries = new long[q][3];
        for (long[] t : queries) for (int j = 0; j < 3; j++) t[j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int value : rangeChoices(p, queries)) out.append(value).append('\n');
        System.out.print(out);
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

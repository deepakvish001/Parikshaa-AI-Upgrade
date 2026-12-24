import java.io.*;
import java.util.*;

public class Main {
    static long strongPairs(int[] code, int d, int k) {
        final int BITS = 17;
        int[][] have = new int[BITS][];
        for (int b = 0; b < BITS; b++) have[b] = new int[1 << (BITS - b)];
        long total = 0;
        for (int j = 0; j < code.length; j++) {
            int x = code[j];
            if (j > d)
                for (int b = 0; b < BITS; b++) have[b][code[j - d - 1] >> b]--;
            int got = 0;
            for (int b = BITS - 1; b >= 0; b--)
                if (((k >> b) & 1) == 0) got += have[b][(x >> b) ^ (k >> b) ^ 1];
            got += have[0][x ^ k];
            total += got;  // viz: player
            for (int b = 0; b < BITS; b++) have[b][x >> b]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt(), k = in.nextInt();
        int[] code = new int[n];
        for (int i = 0; i < n; i++) code[i] = in.nextInt();
        System.out.println(strongPairs(code, d, k));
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

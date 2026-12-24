import java.io.*;
import java.util.*;

public class Main {
    static int countBorders(int n, int L, int[] len) {
        int MOD = 1000000007;
        int[][] ending = new int[L + 1][n];
        int[] total = new int[L + 1];
        for (int t = 1; t <= L; t++) {
            long sum = 0;
            for (int i = 0; i < n; i++) {
                if (len[i] == t) ending[t][i] = 1;
                else if (len[i] < t) ending[t][i] = (total[t - len[i]] - ending[t - len[i]][i] + MOD) % MOD;
                sum += ending[t][i];
            }
            total[t] = (int) (sum % MOD);  // viz: length
        }
        return total[L];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] len = new int[n];
        for (int i = 0; i < n; i++) len[i] = in.nextInt();
        System.out.println(countBorders(n, L, len));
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

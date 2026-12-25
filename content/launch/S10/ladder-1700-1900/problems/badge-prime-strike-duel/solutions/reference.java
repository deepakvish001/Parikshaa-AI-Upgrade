import java.io.*;
import java.util.*;

public class Main {
    static int[] winningMoves(int[] x, int[][] queries) {
        int V = 1000000;
        int[] spf = new int[V + 1];
        for (int p = 2; p <= V; p++)
            if (spf[p] == 0)
                for (int m = p; m <= V; m += p)
                    if (spf[m] == 0) spf[m] = p;
        int n = x.length;
        int[] xors = new int[n + 1];
        int[][] have = new int[n + 1][5];
        for (int i = 0; i < n; i++) {
            int v = x[i], total = 0;
            int[] row = have[i].clone();
            while (v > 1) {
                int p = spf[v], e = 0;
                while (v % p == 0) {
                    v /= p;
                    e++;
                }
                total ^= e;  // viz: pile
                for (int b = 0; b < 5; b++) row[b] += e >> b & 1;
            }
            xors[i + 1] = xors[i] ^ total;
            have[i + 1] = row;
        }
        int[] answer = new int[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int l = queries[k][0], r = queries[k][1];
            int nim = xors[r] ^ xors[l - 1];
            if (nim != 0) {
                int b = 31 - Integer.numberOfLeadingZeros(nim);
                answer[k] = have[r][b] - have[l - 1][b];
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int a : winningMoves(x, queries)) text.append(a).append('\n');
        System.out.print(text);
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

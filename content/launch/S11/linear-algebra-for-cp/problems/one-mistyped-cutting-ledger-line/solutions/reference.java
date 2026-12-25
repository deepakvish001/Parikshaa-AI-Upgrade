import java.io.*;
import java.util.*;

public class Main {
    static int[] suspectLines(int n, int p, int[][] ledger) {
        int m = ledger.length, width = n + 1 + m;
        int[][] rows = new int[m][width];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j <= n; j++) rows[i][j] = ledger[i][j];
            rows[i][n + 1 + i] = 1;
        }
        int rank = 0;
        for (int col = 0; col < n; col++) {
            int pivot = rank;
            while (pivot < m && rows[pivot][col] == 0) pivot++;
            if (pivot == m) continue;
            int[] swap = rows[rank];
            rows[rank] = rows[pivot];
            rows[pivot] = swap;
            int inv = 1;
            for (int b = rows[rank][col], e = p - 2; e > 0; e >>= 1, b = b * b % p)
                if ((e & 1) == 1) inv = inv * b % p;
            for (int r = rank + 1; r < m; r++) {
                int f = rows[r][col] * inv % p;  // viz: clear
                if (f == 0) continue;
                int g = p - f;
                for (int j = col; j < width; j++) rows[r][j] = (rows[r][j] + g * rows[rank][j]) % p;
            }
            rank++;
        }
        int bad = -1;
        for (int r = rank; r < m && bad < 0; r++)
            if (rows[r][n] != 0) bad = r;
        int[] out = new int[m];
        int k = 0;
        for (int i = 0; i < m; i++) {
            boolean ok = true;
            if (bad >= 0) {
                int c = n + 1 + i;
                ok = rows[bad][c] != 0;
                for (int r = rank; r < m && ok; r++)
                    ok = rows[r][n] * rows[bad][c] % p == rows[bad][n] * rows[r][c] % p;
            }
            if (ok) out[k++] = i + 1;  // viz: suspect
        }
        return Arrays.copyOf(out, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), p = in.nextInt();
        int[][] ledger = new int[m][n + 1];
        for (int[] line : ledger)
            for (int j = 0; j <= n; j++) line[j] = in.nextInt();
        int[] answer = suspectLines(n, p, ledger);
        StringBuilder sb = new StringBuilder().append(answer.length);
        for (int x : answer) sb.append(' ').append(x);
        System.out.println(sb);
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

import java.io.*;
import java.util.*;

public class Main {
    // Macro v (1..q): kind[v] is 'L' (left[v] = letter, a = 0) or 'C' (macros left[v], right[v]).
    static long countInPage(int q, char[] kind, int[] left, int[] right, String p) {
        final long mod = 1000000007L;
        int m = p.length();
        int[][] step = new int[m + 1][26];
        step[0][p.charAt(0) - 'a'] = 1;
        for (int state = 1, fall = 0; state <= m; state++) {
            step[state] = step[fall].clone();
            if (state < m) {
                step[state][p.charAt(state) - 'a'] = state + 1;
                fall = step[fall][p.charAt(state) - 'a'];
            }
        }
        int[][] end = new int[q + 1][m + 1];
        long[][] found = new long[q + 1][m + 1];
        for (int v = 1; v <= q; v++) {
            if (kind[v] == 'L') {
                for (int s = 0; s <= m; s++) {
                    end[v][s] = step[s][left[v]];
                    found[v][s] = end[v][s] == m ? 1 : 0;
                }
            } else {
                int i = left[v], j = right[v];
                int[] leave = new int[m + 1];
                long[] total = new long[m + 1];
                for (int s = 0; s <= m; s++) {
                    int mid = end[i][s];
                    leave[s] = end[j][mid];
                    total[s] = (found[i][s] + found[j][mid]) % mod;
                }
                end[v] = leave;
                found[v] = total;  // viz: glue
            }
        }
        return found[q][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] kind = new char[q + 1];
        int[] left = new int[q + 1], right = new int[q + 1];
        for (int v = 1; v <= q; v++) {
            kind[v] = in.next().charAt(0);
            if (kind[v] == 'L') {
                left[v] = in.next().charAt(0) - 'a';
            } else {
                left[v] = in.nextInt();
                right[v] = in.nextInt();
            }
        }
        System.out.println(countInPage(q, kind, left, right, in.next()));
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

import java.io.*;
import java.util.*;

public class Main {
    static long bestLead(int[] v) {
        int n = v.length;
        long[][] one = new long[4][n + 1];
        long[][] two = new long[4][n + 1];
        for (int length = 1; length <= n; length++) {
            long[][] now = new long[4][n + 1];
            for (int left = 0; left + length <= n; left++) {
                int right = left + length - 1;  // viz: part
                for (int mine = 0; mine < 2; mine++) {
                    for (int his = 0; his < 2; his++) {
                        long[] after = one[his * 2 + mine];
                        long best = Math.max(v[left] - after[left + 1], v[right] - after[left]);
                        if (mine == 1 && length >= 2) {
                            long[] rest = two[his * 2];
                            best = Math.max(best, v[left] + v[left + 1] - rest[left + 2]);
                            best = Math.max(best, v[right] + v[right - 1] - rest[left]);
                        }
                        now[mine * 2 + his][left] = best;
                    }
                }
            }
            two = one;
            one = now;
        }
        return one[3][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestLead(v));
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

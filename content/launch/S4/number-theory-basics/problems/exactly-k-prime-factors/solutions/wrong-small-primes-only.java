import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        final int LIMIT = 1000000;
        byte[] omega = new byte[LIMIT + 1];
        // Bug: copies the prime sieve's stop at p * p <= LIMIT, so a prime factor above 1000 is never counted
        for (int p = 2; (long) p * p <= LIMIT; p++) {
            if (omega[p] == 0) {
                for (int m = p; m <= LIMIT; m += p) omega[m]++;
            }
        }
        int[][] pre = new int[8][LIMIT + 1];
        for (int k = 1; k <= 7; k++)
            for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k ? 1 : 0);
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
            out.append(pre[k][n]).append('\n');
        }
        System.out.print(out);
    }
}

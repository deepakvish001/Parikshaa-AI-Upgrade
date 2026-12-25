import java.io.*;
import java.util.*;

public class Main {
    // key[0..n-1]. Return the number of blocks that open exactly one of the boxes a and b.
    static long oneBoxBlocks(int n, int a, int b, int[] key) {
        int[] basis = new int[30], seen = new int[30];
        int cancel = 0;
        long total = 0;
        for (int r = 1; r <= n; r++) {
            int x = key[r - 1], where = r;
            while (x != 0) {
                int h = 31 - Integer.numberOfLeadingZeros(x);
                if (basis[h] == 0) {
                    basis[h] = x;
                    seen[h] = where;
                    break;
                }
                if (seen[h] < where) {
                    int t = basis[h];
                    basis[h] = x;
                    x = t;
                    t = seen[h];
                    seen[h] = where;
                    where = t;
                }
                x ^= basis[h];
            }
            if (x == 0) cancel = Math.max(cancel, where);
            int[] ends = new int[2];
            int[] codes = {a, b};
            for (int k = 0; k < 2; k++) {
                int code = codes[k];
                int left = code != 0 ? r : cancel;
                while (code != 0) {
                    int h = 31 - Integer.numberOfLeadingZeros(code);
                    if (basis[h] == 0) {
                        left = 0;
                        break;
                    }
                    code ^= basis[h];
                    left = Math.min(left, seen[h]);
                }
                ends[k] = left;
            }
            total += Math.abs(ends[0] - ends[1]);  // viz: clerk
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        int[] key = new int[n];
        for (int i = 0; i < n; i++) key[i] = in.nextInt();
        System.out.println(oneBoxBlocks(n, a, b, key));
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

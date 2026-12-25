import java.io.*;
import java.util.*;

public class Main {
    // groups[i] is a string of n characters. Writes the status and returns the struck count.
    static int readLedger(int n, String[] groups, int[] parity, char[] status) {
        long[] row = new long[n];
        int[] value = new int[n];
        int struck = 0;
        for (int k = 0; k < groups.length; k++) {  // viz: line
            long mask = 0;
            for (int i = 0; i < n; i++) mask = mask * 2 + (groups[k].charAt(i) - '0');
            int p = parity[k];
            for (int high = n - 1; high >= 0 && mask != 0; high--) {
                if ((mask >> high & 1) == 0) continue;
                if (row[high] == 0) {
                    row[high] = mask;
                    value[high] = p;
                    break;
                }
                mask ^= row[high];
                p ^= value[high];
            }
            if (mask == 0 && p == 1) struck++;
        }
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if ((row[i] >> j & 1) == 1 && row[j] != 0) {
                    row[i] ^= row[j];
                    value[i] ^= value[j];
                }
            }
        }
        for (int j = n - 1; j >= 0; j--) {
            if (row[j] == (1L << j)) status[n - 1 - j] = value[j] == 1 ? 'M' : 'P';
            else status[n - 1 - j] = '?';
        }
        return struck;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String[] groups = new String[m];
        int[] parity = new int[m];
        for (int i = 0; i < m; i++) {
            groups[i] = in.next();
            parity[i] = in.nextInt();
        }
        char[] status = new char[n];
        System.out.println(readLedger(n, groups, parity, status));
        System.out.println(new String(status));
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

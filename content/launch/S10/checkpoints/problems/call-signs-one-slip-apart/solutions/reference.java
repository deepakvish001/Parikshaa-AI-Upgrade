import java.io.*;
import java.util.*;

public class Main {
    static long pack(String s) {
        long code = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            long v = ch <= '9' ? ch - '0' + 1 : ch - 'A' + 11;
            code |= v << (6 * i);
        }
        return code;
    }

    static int below(long[] all, long x) {
        int low = 0, high = all.length;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (all[mid] < x) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static long closeCalls(String[] signs) {
        int n = signs.length;
        long[] all = new long[n];
        for (int k = 0; k < n; k++) all[k] = pack(signs[k]);
        Arrays.sort(all);
        long total = 0;
        for (int i = 0; i < 8; i++) {
            long star = 63L << (6 * i);
            long[] keys = new long[n];
            int m = 0;
            for (long x : all)
                if ((x & star) != 0) keys[m++] = x | star;
            Arrays.sort(keys, 0, m);
            long run = 0;
            for (int k = 0; k < m; k++) {
                if (k == 0 || keys[k] != keys[k - 1]) run = 0;
                total += run;
                run++;
            }
            run = 0;
            long previous = -1;
            for (long x : all) {
                if ((x & star) == 0) continue;
                if (x != previous) run = 0;
                previous = x;
                total -= run;
                run++;
            }
        }
        for (long x : all) {  // viz: sign
            for (int i = 0; i < 8; i++) {
                long here = (x >>> (6 * i)) & 63;
                if (here == 0) break;
                long nextChar = (x >>> (6 * i + 6)) & 63;
                if (nextChar != 0 && here < nextChar) {
                    long y = x ^ ((here ^ nextChar) << (6 * i)) ^ ((here ^ nextChar) << (6 * i + 6));
                    total += below(all, y + 1) - below(all, y);
                }
                if (i == 0 || here != ((x >>> (6 * i - 6)) & 63)) {
                    long y = (x & ((1L << (6 * i)) - 1)) | ((x >>> (6 * i + 6)) << (6 * i));
                    total += below(all, y + 1) - below(all, y);
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] signs = new String[n];
        for (int k = 0; k < n; k++) signs[k] = in.next();
        System.out.println(closeCalls(signs));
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

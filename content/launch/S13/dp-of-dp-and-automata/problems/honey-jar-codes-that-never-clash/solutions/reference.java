import java.io.*;
import java.util.*;

public class Main {
    static final long CAP = 2000000000000000L;

    // Numbers with digit d here: the lower digits send up a carry c, and the front part accepts the next carry.
    static long block(int p, int d, boolean[] ok, long[] below) {
        long found = 0;
        for (int c = 0; c < p; c++) {
            int y = p * d + c;
            if (y % 10 != d && ok[y / 10]) found = Math.min(CAP, found + below[c]);
        }
        return found;
    }

    // Return the code as a string, or "-1".
    static String kthCode(int p, long q) {
        if (p % 10 == 1) return "-1";
        boolean[] ok = new boolean[p];
        Arrays.fill(ok, true);
        List<long[]> counts = new ArrayList<>();
        counts.add(new long[p]);
        counts.get(0)[0] = 1;
        while (true) {
            long[] below = counts.get(counts.size() - 1);
            long total = 0;
            for (int d = 1; d < 10; d++) total += block(p, d, ok, below);
            if (q <= total) break;
            q -= total;
            long[] longer = new long[p];
            for (int c = 0; c < p; c++) {
                if (below[c] == 0) continue;
                for (int d = 0; d < 10; d++) {
                    int y = p * d + c;
                    if (y % 10 != d) longer[y / 10] = Math.min(CAP, longer[y / 10] + below[c]);
                }
            }
            counts.add(longer);
        }
        StringBuilder code = new StringBuilder();
        for (int at = counts.size() - 1; at >= 0; at--) {
            int d = code.length() == 0 ? 1 : 0;
            while (true) {
                long here = block(p, d, ok, counts.get(at));  // viz: digit
                if (q <= here) break;
                q -= here;
                d++;
            }
            code.append(d);
            boolean[] nextOk = new boolean[p];
            for (int c = 0; c < p; c++) {
                int y = p * d + c;
                nextOk[c] = y % 10 != d && ok[y / 10];
            }
            ok = nextOk;
        }
        return code.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt();
        long q = in.nextLong();
        System.out.println(kthCode(p, q));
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

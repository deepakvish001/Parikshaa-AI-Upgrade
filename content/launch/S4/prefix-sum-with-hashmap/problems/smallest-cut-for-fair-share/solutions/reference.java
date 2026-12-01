import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong();
        long[] a = new long[n];
        long total = 0;   // up to 2 * 10^14: needs 64 bits
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            total += a[i];
        }
        long need = total % p;   // the cut must leave this remainder behind
        if (need == 0) {
            System.out.println(0);
            return;
        }
        HashMap<Long, Integer> last = new HashMap<>();   // residue of a prefix -> the LAST prefix length with it
        last.put(0L, 0);
        long pre = 0;
        int best = n;   // n stands for "only the whole array works"
        for (int j = 1; j <= n; j++) {
            pre = (pre + a[j - 1]) % p;
            long want = Math.floorMod(pre - need, p);
            Integer at = last.get(want);
            if (at != null && j - at < best) {
                best = j - at;   // viz: better
            }
            last.put(pre, j);   // viz: day
        }
        System.out.println(best < n ? best : -1);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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

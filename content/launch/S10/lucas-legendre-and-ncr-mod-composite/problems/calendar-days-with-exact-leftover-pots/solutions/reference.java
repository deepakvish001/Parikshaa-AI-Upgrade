import java.io.*;
import java.util.*;

public class Main {
    static long countDays(long a, long b, int p, int x) {
        int[] index = new int[x + 1];
        List<Integer> divisors = new ArrayList<>();
        for (int d = 1; d <= x; d++)
            if (x % d == 0) {
                index[d] = divisors.size();
                divisors.add(d);
            }
        int m = divisors.size();
        int[][] factor = new int[m][], next = new int[m][];
        for (int i = 0; i < m; i++) {
            List<Integer> found = new ArrayList<>();
            for (int c : divisors) if (c <= p && divisors.get(i) % c == 0) found.add(c);
            factor[i] = new int[found.size()];
            next[i] = new int[found.size()];
            for (int s = 0; s < found.size(); s++) {
                factor[i][s] = found.get(s);
                next[i][s] = index[divisors.get(i) / found.get(s)];
            }
        }
        List<long[]> open = new ArrayList<>();
        open.add(new long[m]);
        open.get(0)[0] = 1;
        long total = 0;
        long[] limits = {b + 1, a};
        for (int side = 0; side < 2; side++) {
            long limit = limits[side];
            int[] digits = new int[64];
            int length = 0;
            for (; limit > 0; limit /= p) digits[length++] = (int) (limit % p);
            while (open.size() < length) {
                long[] row = new long[m], last = open.get(open.size() - 1);
                for (int i = 0; i < m; i++)
                    for (int j : next[i]) row[i] += last[j];
                open.add(row);
            }
            int need = x;
            long found = 0;
            for (int rest = length - 1; rest >= 0; rest--) {
                int digit = digits[rest], at = index[need];
                for (int s = 0; s < factor[at].length; s++)
                    if (factor[at][s] <= digit) found += open.get(rest)[next[at][s]];
                if (need % (digit + 1) != 0) break;  // viz: walk
                need /= digit + 1;
            }
            total += side == 0 ? found : -found;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int p = in.nextInt(), x = in.nextInt();
            System.out.println(countDays(a, b, p, x));
        }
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

import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashSet<Long> have = new HashSet<>(2 * n + 1);   // repeats collapse into 1 entry
        for (int i = 0; i < n; i++) have.add(in.nextLong());
        HashMap<Long, Integer> endLen = new HashMap<>();   // last number of a chain -> its length
        List<long[]> starts = new ArrayList<>();           // (first number, length) of every chain
        for (long x : have) {
            if (!have.contains(x - 1)) {   // x starts a chain: walk up from here only
                long y = x;
                while (have.contains(y + 1)) y++;
                int length = (int) (y - x + 1);
                endLen.put(y, length);   // viz: run
                starts.add(new long[] {x, length});
            }
        }
        int best = 0;
        for (long[] s : starts) {
            long x = s[0];
            int length = (int) s[1];
            int cand = length + 1;   // buy the number just after this chain
            int left = endLen.getOrDefault(x - 2, 0);   // a chain that ends exactly 1 missing number before x
            if (left > 0) cand = left + 1 + length;   // buy x - 1 and join the 2 chains
            best = Math.max(best, cand);   // viz: best
        }
        System.out.println(best);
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

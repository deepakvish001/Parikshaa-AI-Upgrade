import java.io.*;
import java.util.*;

public class Main {
    // cut i runs from starts[i] to ends[i]; window j is ls[j]..rs[j].
    static long[] nestedPairs(int[] starts, int[] ends, int[] ls, int[] rs) {
        int n = starts.length, q = ls.length;
        int[] sortedEnds = ends.clone(), seen = new int[n + 1];
        Arrays.sort(sortedEnds);
        long[] pairs = new long[n + 1], answer = new long[q], cuts = new long[n], order = new long[q];
        for (int i = 0; i < n; i++) cuts[i] = -(starts[i] * 10000000L + ends[i]);
        for (int j = 0; j < q; j++) order[j] = -ls[j] * 100000L + j;
        Arrays.sort(cuts);
        Arrays.sort(order);
        int used = 0;
        for (long key : order) {
            int j = (int) Math.floorMod(key, 100000L);
            while (used < n && -cuts[used] / 10000000L >= ls[j]) {
                int pos = Arrays.binarySearch(sortedEnds, (int) (-cuts[used] % 10000000L)) + 1;
                int inner = 0;
                for (int i = pos - 1; i > 0; i -= i & -i) inner += seen[i];
                for (int i = pos; i <= n; i += i & -i) {  // viz: cut
                    seen[i] += 1;
                    pairs[i] += inner;
                }
                used++;
            }
            int at = Arrays.binarySearch(sortedEnds, rs[j]);
            int count = at >= 0 ? at + 1 : -at - 1;
            long total = 0;
            for (int i = count; i > 0; i -= i & -i) total += pairs[i];
            answer[j] = total;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] starts = new int[n], ends = new int[n], ls = new int[q], rs = new int[q];
        for (int i = 0; i < n; i++) {
            starts[i] = in.nextInt();
            ends[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            ls[i] = in.nextInt();
            rs[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long x : nestedPairs(starts, ends, ls, rs)) sb.append(x).append('\n');
        System.out.print(sb);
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

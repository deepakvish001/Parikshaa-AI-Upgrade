import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;

    // Return the number of lists with exactly d extra brews, modulo P.
    static long extraBrews(int k, int c, int n, int d) {
        // state: places h[0] < ... < h[c-1]; a cheapest set has at least i + 1 kinds among the first h[i]
        List<Integer> first = new ArrayList<>();
        for (int i = 0; i < c; i++) first.add(i + 1);
        Map<List<Integer>, Integer> number = new HashMap<>();
        number.put(first, 0);
        List<List<Integer>> states = new ArrayList<>();
        states.add(first);
        List<List<int[]>> moves = new ArrayList<>();
        for (int s = 0; s < states.size(); s++) {
            List<Integer> h = states.get(s);
            int last = h.get(c - 1);
            List<int[]> out = new ArrayList<>();
            int[] prev = null;
            for (int j = 1; j <= k; j++) {
                List<Integer> to = new ArrayList<>(h);
                if (j > last) {
                    for (int t = 1; t < c; t++) to.set(t, h.get(t) + 1);
                } else {
                    for (int t = 0; h.get(t) < j; t++) to.set(t + 1, h.get(t) + 1);
                }
                to.set(0, 1);
                Integer id = number.get(to);
                if (id == null) {
                    id = states.size();
                    number.put(to, id);
                    states.add(to);
                }
                int extra = j > c && j <= last ? 1 : 0;
                if (prev != null && prev[0] == id && prev[1] == extra) {
                    prev[2]++;
                } else {
                    prev = new int[] {id, extra, 1};
                    out.add(prev);
                }
            }
            moves.add(out);  // viz: state
        }
        int size = states.size();
        long[][] now = new long[size][d + 1];
        now[0][0] = 1;
        for (int guest = 0; guest < n; guest++) {
            long[][] after = new long[size][d + 1];
            for (int s = 0; s < size; s++) {
                long[] from = now[s];
                for (int[] m : moves.get(s)) {
                    long[] to = after[m[0]];
                    int extra = m[1];
                    long times = m[2];
                    for (int e = 0; e + extra <= d && e <= guest; e++) to[e + extra] = (int) (to[e + extra] + from[e] * times);
                }
            }
            for (long[] row : after) for (int e = 0; e <= d; e++) row[e] %= P;
            now = after;  // viz: guest
        }
        long answer = 0;
        for (long[] row : now) answer += row[d];
        return answer % P;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), c = in.nextInt(), n = in.nextInt(), d = in.nextInt();
        System.out.println(extraBrews(k, c, n, d));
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

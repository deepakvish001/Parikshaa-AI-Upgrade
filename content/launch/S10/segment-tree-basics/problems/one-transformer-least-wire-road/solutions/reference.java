import java.io.*;
import java.util.*;

public class Main {
    static int size;

    static long prefix(long[] tree, int end) {
        long total = 0;
        for (int lo = size, hi = size + end; lo < hi; lo /= 2, hi /= 2)
            if ((hi & 1) == 1) total += tree[--hi];
        return total;
    }

    // events[j] = {1, i, v} pole i now serves v houses, {2, l, r} question.
    static List<Long> wireNeeded(int[] x, int[] w, int[][] events) {
        int n = x.length;
        size = 1;
        while (size <= n) size *= 2;
        long[] count = new long[2 * size], moment = new long[2 * size];
        for (int i = 0; i < n; i++) {
            count[size + i] = w[i];
            moment[size + i] = (long) w[i] * x[i];
        }
        for (int node = size - 1; node > 0; node--) {
            count[node] = count[2 * node] + count[2 * node + 1];
            moment[node] = moment[2 * node] + moment[2 * node + 1];
        }
        List<Long> answers = new ArrayList<>();
        for (int[] e : events) {
            int a = e[1], b = e[2];
            if (e[0] == 1) {
                long more = b - count[size + a - 1];
                for (int node = size + a - 1; node > 0; node /= 2) {
                    count[node] += more;
                    moment[node] += more * x[a - 1];
                }
                continue;
            }
            long before = prefix(count, a - 1), upto = prefix(count, b), houses = upto - before;
            if (houses == 0) {
                answers.add(0L);
                continue;
            }
            long need = before + (houses + 1) / 2;
            int node = 1;
            while (node < size) {
                node *= 2;
                if (count[node] < need) {  // viz: down
                    need -= count[node];
                    node++;
                }
            }
            int p = node - size;
            long near = prefix(count, p + 1), nearMoment = prefix(moment, p + 1);
            long left = x[p] * (near - before) - (nearMoment - prefix(moment, a - 1));
            long right = (prefix(moment, b) - nearMoment) - x[p] * (upto - near);
            answers.add(left + right);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] x = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : wireNeeded(x, w, events)) out.append(v).append('\n');
        System.out.print(out);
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

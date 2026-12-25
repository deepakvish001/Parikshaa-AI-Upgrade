import java.io.*;
import java.util.*;

public class Main {
    // c has the n customer numbers in register order. Return one answer for each (x, y) in queries.
    static long[] countBefore(int n, int[] c, int[][] queries) {
        int[] count = new int[n + 1];
        for (int who : c) count[who]++;
        int[][] where = new int[n + 1][];
        for (int who = 0; who <= n; who++) where[who] = new int[count[who]];
        int[] filled = new int[n + 1];
        for (int line = 0; line < n; line++) where[c[line]][filled[c[line]]++] = line;
        HashMap<Long, Long> known = new HashMap<>();
        long[] answers = new long[queries.length];
        for (int k = 0; k < queries.length; k++) {
            long key = (long) queries[k][0] * (n + 1) + queries[k][1];
            Long found = known.get(key);
            if (found != null) {
                answers[k] = found;
                continue;
            }
            int[] first = where[queries[k][0]];
            int[] second = where[queries[k][1]];
            long total = 0;
            if (first.length <= second.length) {
                for (int i : first)
                    total += second.length - below(second, i + 1);  // viz: after
            } else {
                for (int j : second)
                    total += below(first, j);  // viz: before
            }
            known.put(key, total);
            answers[k] = total;
        }
        return answers;
    }

    static int below(int[] a, int value) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : countBefore(n, c, queries)) out.append(answer).append('\n');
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

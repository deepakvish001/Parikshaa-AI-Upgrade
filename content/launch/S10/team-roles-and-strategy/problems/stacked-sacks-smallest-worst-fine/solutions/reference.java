import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i], w[i] belong to lot i; rules[k] = {u, v} with u before v. Return the smallest worst fine.
    static long leastWorstFine(int[] d, int[] c, int[] w, int[][] rules) {
        int n = d.length;
        int[][] ordered = rules.clone();
        Arrays.sort(ordered, (a, b) -> Integer.compare(b[0], a[0]));
        long total = 0;
        int heaviest = 0;
        for (int i = 0; i < n; i++) {
            total += d[i];
            heaviest = Math.max(heaviest, w[i]);
        }
        long low = 0, high = heaviest * total;
        long[] due = new long[n], order = new long[n];
        while (low < high) {
            long mid = (low + high) / 2;
            for (int i = 0; i < n; i++) due[i] = c[i] + mid / w[i];
            for (int[] r : ordered) due[r[0]] = Math.min(due[r[0]], due[r[1]] - d[r[1]]);
            // one number holds (deadline, lot); deadlines can be negative
            for (int i = 0; i < n; i++) order[i] = due[i] * 32768 + i;
            Arrays.sort(order);
            long clock = 0;
            boolean fits = true;
            for (long key : order) {
                int i = (int) Math.floorMod(key, 32768L);
                clock += d[i];
                if (clock > due[i]) {
                    fits = false;
                    break;
                }
            }
            if (fits) high = mid;  // viz: probe
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] d = new int[n], c = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int k = 0; k < m; k++) {
            rules[k][0] = in.nextInt() - 1;
            rules[k][1] = in.nextInt() - 1;
        }
        System.out.println(leastWorstFine(d, c, w, rules));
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

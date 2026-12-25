import java.io.*;
import java.util.*;

public class Main {
    // a[i][j] and w[i][j] are the setting and the cost of an alarm. Return the least total cost.
    static long leastCost(int r, int c, int[][] a, int[][] w) {
        int[] values = new int[r * c];
        for (int i = 0; i < r; i++) System.arraycopy(a[i], 0, values, i * c, c);
        Arrays.sort(values);
        int distinct = 1;
        for (int x : values) if (x != values[distinct - 1]) values[distinct++] = x;
        long cost = 0;
        // a job: {lo, hi, then level, first, end of each part}; its final settings lie in values[lo..hi]
        ArrayDeque<int[]> jobs = new ArrayDeque<>();
        int[] all = new int[2 + 3 * r];
        all[1] = distinct - 1;
        for (int i = 0; i < r; i++) {
            all[2 + 3 * i] = i;
            all[4 + 3 * i] = c;
        }
        jobs.push(all);
        int[] low = new int[r * c + r], pick = new int[r * c + r], from = new int[r];
        int[] small = new int[2 + 3 * r], large = new int[2 + 3 * r];
        while (!jobs.isEmpty()) {
            int[] job = jobs.pop();
            int many = (job.length - 2) / 3;
            if (job[0] == job[1]) {
                int x = values[job[0]];
                for (int k = 0; k < many; k++) {
                    int i = job[2 + 3 * k];
                    for (int j = job[3 + 3 * k]; j < job[4 + 3 * k]; j++) cost += (long) w[i][j] * Math.abs(a[i][j] - x);
                }
                continue;
            }
            int mid = (job[0] + job[1]) / 2, edge = values[mid], used = 0;
            // low[from[k] + x]: the best of part k and the parts below it when part k cuts at first + x or before
            for (int k = many - 1; k >= 0; k--) {
                int i = job[2 + 3 * k], first = job[3 + 3 * k], end = job[4 + 3 * k];
                from[k] = used;
                int total = 0, best = Integer.MAX_VALUE, at = first;
                for (int j = first; j <= end; j++) {
                    int t = total;
                    if (k + 1 < many) t += low[from[k + 1] + Math.min(j, job[7 + 3 * k]) - job[6 + 3 * k]];
                    if (t < best) {
                        best = t;
                        at = j;
                    }
                    low[used] = best;
                    pick[used++] = at;
                    if (j < end) total += a[i][j] > edge ? w[i][j] : -w[i][j];
                }
            }
            int cut = c, s = 2, l = 2;
            for (int k = 0; k < many; k++) {
                int i = job[2 + 3 * k], first = job[3 + 3 * k], end = job[4 + 3 * k];
                cut = pick[from[k] + Math.min(cut, end) - first];  // viz: cut
                if (cut > first) {
                    small[s++] = i;
                    small[s++] = first;
                    small[s++] = cut;
                }
                if (cut < end) {
                    large[l++] = i;
                    large[l++] = cut;
                    large[l++] = end;
                }
            }
            if (l > 2) {
                large[0] = mid + 1;
                large[1] = job[1];
                jobs.push(Arrays.copyOf(large, l));
            }
            if (s > 2) {
                small[0] = job[0];
                small[1] = mid;
                jobs.push(Arrays.copyOf(small, s));
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] a = new int[r][c], w = new int[r][c];
        for (int[] row : a) for (int j = 0; j < c; j++) row[j] = in.nextInt();
        for (int[] row : w) for (int j = 0; j < c; j++) row[j] = in.nextInt();
        System.out.println(leastCost(r, c, a, w));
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

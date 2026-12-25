import java.io.*;
import java.util.*;

public class Main {
    static int[] value, mint;
    static long[] added;

    static long plain(int low, int high) {
        long sum = 0;
        for (int i = low; i < high; i++) sum += value[i] + added[mint[i]];
        return sum;
    }

    // value and mint are 0-based; event i is (type[i], a[i], b[i]) as in the input. Return the totals.
    static List<Long> trayTotals(int[] values, int[] mints, int[] type, int[] a, int[] b) {
        value = values;
        mint = mints;
        int n = value.length;
        int limit = (int) Math.sqrt(n);
        int width = limit + 1, blocks = (n - 1) / width + 1;
        int[] size = new int[n + 1], filled = new int[n + 1];
        for (int m : mint) size[m]++;
        int[][] trays = new int[n + 1][], heavy = new int[n + 1][];
        for (int m = 0; m <= n; m++) trays[m] = new int[size[m]];
        for (int i = 0; i < n; i++) trays[mint[i]][filled[mint[i]]++] = i;
        for (int m = 1; m <= n; m++) {
            if (size[m] <= limit) continue;
            heavy[m] = new int[blocks];
            for (int i : trays[m]) heavy[m][i / width]++;
        }
        long[] total = new long[blocks];
        added = new long[n + 1];
        List<Long> out = new ArrayList<>();
        for (int i = 0; i < n; i++) total[i / width] += value[i];
        for (int e = 0; e < type.length; e++) {
            if (type[e] == 1) {
                int m = a[e];
                long d = b[e];
                added[m] += d;  // viz: raise
                if (heavy[m] != null) {
                    for (int k = 0; k < blocks; k++) total[k] += d * heavy[m][k];
                } else {
                    for (int i : trays[m]) total[i / width] += d;
                }
            } else {
                int low = a[e] - 1, high = b[e] - 1;
                int first = low / width, last = high / width;
                long answer = 0;
                if (first == last) {
                    answer = plain(low, high + 1);
                } else {
                    answer = plain(low, (first + 1) * width) + plain(last * width, high + 1);
                    for (int k = first + 1; k < last; k++) answer += total[k];
                }
                out.add(answer);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] values = new int[n], mints = new int[n], type = new int[q], a = new int[q], b = new int[q];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        for (int i = 0; i < n; i++) mints[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            type[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : trayTotals(values, mints, type, a, b)) sb.append(v).append('\n');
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

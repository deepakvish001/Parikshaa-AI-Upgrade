import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] a, int value) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // asks[j] is {l, r, target}. Return the smallest ceiling for each, or -1.
    static long[] fineCeilings(int[] fines, long[][] asks) {
        int n = fines.length, size = 1;
        while (size < n) size *= 2;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = ((long) fines[i] << 20) | i;
        Arrays.sort(order);
        int[][] rolls = new int[2 * size][0];
        long[][] paid = new long[2 * size][];
        long[] high = new long[2 * size];
        Arrays.fill(high, order[n - 1] >> 20);
        for (int k = 0; k < n; k++) {
            rolls[size + k] = new int[] {(int) (order[k] & 1048575) + 1};
            high[size + k] = order[k] >> 20;
        }
        for (int v = size - 1; v > 0; v--) {
            int[] a = rolls[2 * v], b = rolls[2 * v + 1], c = new int[a.length + b.length];
            for (int i = 0, j = 0, t = 0; t < c.length; t++) c[t] = j >= b.length || (i < a.length && a[i] < b[j]) ? a[i++] : b[j++];
            rolls[v] = c;
            high[v] = high[2 * v + 1];
        }
        for (int v = 1; v < 2 * size; v++) {
            paid[v] = new long[rolls[v].length + 1];
            for (int i = 0; i < rolls[v].length; i++) paid[v][i + 1] = paid[v][i] + fines[rolls[v][i] - 1];
        }
        long[] out = new long[asks.length];
        for (int t = 0; t < asks.length; t++) {
            int l = (int) asks[t][0], r = (int) asks[t][1];
            long target = asks[t][2], many = r - l + 1, full = 0, low = 0;
            if (paid[1][r] - paid[1][l - 1] < target) {
                out[t] = -1;
                continue;
            }
            int v = 1;
            while (v < size) {
                v *= 2;
                int a = below(rolls[v], l), b = below(rolls[v], r + 1);
                long money = paid[v][b] - paid[v][a];
                if (low + money + high[v] * (many - full - (b - a)) < target) {
                    full += b - a;
                    low += money;  // viz: full
                    v++;
                }
            }
            long rest = many - full;
            out[t] = (target - low + rest - 1) / rest;  // viz: cap
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] fines = new int[n];
        for (int i = 0; i < n; i++) fines[i] = in.nextInt();
        long[][] asks = new long[q][3];
        for (long[] a : asks) for (int j = 0; j < 3; j++) a[j] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (long c : fineCeilings(fines, asks)) sb.append(c).append('\n');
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

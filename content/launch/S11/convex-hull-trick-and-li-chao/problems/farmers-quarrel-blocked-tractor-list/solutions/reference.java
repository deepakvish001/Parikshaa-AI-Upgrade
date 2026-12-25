import java.io.*;
import java.util.*;

public class Main {
    static long[] slopes, bases;
    static int[] first, length, pointer;
    static long t, value;

    static void visit(int node) {
        int at = first[node], k = pointer[node];
        long cost = slopes[at + k] * t + bases[at + k];
        while (k + 1 < length[node]) {
            long later = slopes[at + k + 1] * t + bases[at + k + 1];
            if (later > cost) break;
            cost = later;
            k++;
        }
        pointer[node] = k;
        if (value < 0 || cost < value) value = cost;
    }

    static long[] cheapestAllowed(int n, int q, long[] fee, long[] rate, long[] h, int[][] banned) {
        int[] room = new int[2 * n];
        for (int i = 0; i < n; i++)
            for (int node = i + n; node > 0; node >>= 1) room[node]++;
        first = new int[2 * n];
        length = new int[2 * n];
        pointer = new int[2 * n];
        int total = 0;
        for (int node = 1; node < 2 * n; node++) {
            first[node] = total;
            total += room[node];
        }
        slopes = new long[total];
        bases = new long[total];
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> rate[a] != rate[b] ? Long.compare(rate[b], rate[a]) : Long.compare(fee[a], fee[b]));
        for (int i : order) {
            long m = rate[i], b = fee[i];
            for (int node = i + n; node > 0; node >>= 1) {
                int at = first[node], size = length[node];
                if (size > 0 && slopes[at + size - 1] == m) continue;
                while (size > 1) {
                    long m1 = slopes[at + size - 2], b1 = bases[at + size - 2];
                    long m2 = slopes[at + size - 1], b2 = bases[at + size - 1];
                    if ((b - b1) * (m1 - m2) > (b2 - b1) * (m1 - m)) break;
                    size--;
                }
                slopes[at + size] = m;
                bases[at + size] = b;
                length[node] = size + 1;
            }
        }
        Integer[] farmers = new Integer[q];
        for (int j = 0; j < q; j++) farmers[j] = j;
        Arrays.sort(farmers, (a, b) -> Long.compare(h[a], h[b]));
        long[] best = new long[q];
        for (int j : farmers) {
            t = h[j];
            value = -1;
            int[] list = banned[j].clone();
            Arrays.sort(list);
            int left = 0;
            for (int g = 0; g <= list.length; g++) {
                int stop = g < list.length ? list[g] : n + 1;
                for (int lo = left + n, hi = stop - 1 + n; lo < hi; lo >>= 1, hi >>= 1) {
                    if ((lo & 1) == 1) visit(lo++);
                    if ((hi & 1) == 1) visit(--hi);
                }
                left = stop;
            }
            best[j] = value;  // viz: farmer
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] fee = new long[n], rate = new long[n], h = new long[q];
        for (int i = 0; i < n; i++) {
            fee[i] = in.nextLong();
            rate[i] = in.nextLong();
        }
        int[][] banned = new int[q][];
        for (int j = 0; j < q; j++) {
            h[j] = in.nextLong();
            banned[j] = new int[in.nextInt()];
            for (int k = 0; k < banned[j].length; k++) banned[j][k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : cheapestAllowed(n, q, fee, rate, h, banned)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
